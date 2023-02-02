import { AdSyncEventType } from "../../../common/desktop/imapimport/adsync/AdSyncEventListener"
import {
	getFolderSyncStateForMailboxPath,
	ImapImportState,
	imapMailToImportMailParams,
	importImapAccountToImapAccount,
	ImportState,
} from "../../../common/api/common/utils/imapImportUtils/ImapImportUtils.js"
import { ImapAccount, ImapMailboxState, ImapMailId, ImapSyncState } from "../../../common/desktop/imapimport/adsync/ImapSyncState.js"
import { ImapMailbox, ImapMailboxStatus } from "../../../common/api/common/utils/imapImportUtils/ImapMailbox.js"
import { ImapMail, ImapMailAttachment } from "../../../common/api/common/utils/imapImportUtils/ImapMail.js"
import { ImapError } from "../../../common/desktop/imapimport/adsync/imapmail/ImapError.js"

import { assertNotNull, first, getFirstOrThrow, isEmpty, uint8ArrayToString } from "@tutao/utils"
import { sha256Hash } from "@tutao/crypto"
import { MaybePromise } from "rollup"
import { elementIdPart, tutanotaTypeRefs } from "@tutao/typerefs"
import { ProgrammingError } from "@tutao/app-env"
import { ImapImportDataFile, ImapImportTutanotaFileId, ImportMailFacade, ImportMailParams } from "../../../common/api/worker/facades/lazy/ImportMailFacade"
import { SuspensionError } from "../../../common/api/common/error/SuspensionError"
import { ImapImportFacade } from "../../../common/native/common/generatedipc/ImapImportFacade"
import { ImapImportSystemFacade } from "../../../common/native/common/generatedipc/ImapImportSystemFacade"
import { ImportImapFacade } from "../../../common/api/worker/facades/lazy/ImportImapFacade"
import { ImapGetMailboxResult } from "../../../common/desktop/imapimport/adsync/imapmail/ImapGetMailboxResult"

const DEFAULT_TUTANOTA_SERVER_POSTPONE_TIME = 120 * 1000 // 120 seconds

type BaseInitializeImapImportParams = {
	importImapAccount: tutanotaTypeRefs.ImportImapAccount
	maxQuota: string
	isModifyingExistingImport: boolean
	imapSyncLabelData: tutanotaTypeRefs.ManageLabelServiceLabelData | null
	mailGroupId: Id
}

export type InitializeImapImportParams =
	| (BaseInitializeImapImportParams & {
			matchImportFoldersToTutanotaFolders: true
			imapMailboxesToTutaFolders: Map<string, Id>
			rootImportMailFolderName?: never
	  })
	| (BaseInitializeImapImportParams & {
			matchImportFoldersToTutanotaFolders: false

			rootImportMailFolderName: string

			imapMailboxesToTutaFolders?: never
	  })

export type ImapOk = { state: ImapImportState; remoteStateId?: IdTuple }

// fixme can we type it in a way that remote state id is always there for "successful" states?
export type ImportResult = {
	result: ImapOk
	error?: ImapError
}

// fixme since this class is so stateful, it is difficult to refactor it to make multiple simultaneous imports work
export class ImapImporter implements ImapImportFacade {
	private imapImportState: ImapImportState = new ImapImportState(ImportState.NOT_INITIALIZED)
	private importImapAccountSyncState: tutanotaTypeRefs.ImportImapAccountSyncState | null = null
	private importImapFolderSyncStates?: tutanotaTypeRefs.ImportImapFolderSyncState[]
	private imapMailboxesToTutaFolders?: Map<string, Id> = new Map()
	private deduplicatedImportedAttachmentHashToFileId?: Map<string, MaybePromise<IdTuple | undefined>>
	private importedMessageIds: Set<string> = new Set()

	constructor(
		private readonly imapImportSystemFacade: ImapImportSystemFacade,
		private readonly importImapFacade: ImportImapFacade,
		private readonly importMailFacade: ImportMailFacade,
	) {}

	/**
		TODO: This function has side effects *AND* returns data, perhaps do only one of those?
	 */
	async initializeImport(initializeParams: InitializeImapImportParams): Promise<ImportResult> {
		const importImapAccountSyncState = await this.getImportImapAccountSyncState(initializeParams)
		this.imapMailboxesToTutaFolders = initializeParams.imapMailboxesToTutaFolders
		if (importImapAccountSyncState == null) {
			this.importImapAccountSyncState = await this.importImapFacade.initializeImapImport(initializeParams)
		} else {
			this.importImapAccountSyncState = await this.importImapFacade.updateImapImport(initializeParams, importImapAccountSyncState)
		}

		if (importImapAccountSyncState?.postponedUntil) {
			this.imapImportState = new ImapImportState(ImportState.PAUSED, new Date(parseInt(importImapAccountSyncState?.postponedUntil)))
		} else {
			this.imapImportState = new ImapImportState(ImportState.PAUSED)
		}

		return Promise.resolve({ result: { state: this.imapImportState, remoteStateId: this.importImapAccountSyncState!._id } })
	}

	private async getImportImapAccountSyncState(initializeParams: InitializeImapImportParams) {
		return first(
			(await this.getImportImapAccountSyncStatesForMailGroup(initializeParams.mailGroupId)).filter(
				(accountSyncState) => accountSyncState.imapAccount.userName === initializeParams.importImapAccount.userName,
			),
		)
	}

	/**
	 * Attempts to continue an import from existing state, may return errors in case of failure.
	 */
	async continueImport(imapAccountSyncStateId: IdTuple): Promise<ImportResult> {
		if (this.imapImportState.state === ImportState.RUNNING) {
			return { result: { state: this.imapImportState, remoteStateId: this.importImapAccountSyncState!._id } }
		}

		if (this.imapImportState.state === ImportState.POSTPONED && this.imapImportState.postponedUntil.getTime() > Date.now()) {
			this.imapImportState.state = ImportState.POSTPONED
			return { result: { state: this.imapImportState, remoteStateId: this.importImapAccountSyncState!._id } }
		}

		this.importImapAccountSyncState = await this.loadImportImapAccountSyncStateById(imapAccountSyncStateId)

		if (this.importImapAccountSyncState == null) {
			this.imapImportState = new ImapImportState(ImportState.NOT_INITIALIZED)
			return { result: { state: this.imapImportState } }
		}

		const postponedUntil = this.importImapAccountSyncState?.postponedUntil
		if (postponedUntil) {
			this.imapImportState.postponedUntil = new Date(Number.parseInt(postponedUntil))
		}

		if (this.imapImportState.postponedUntil.getTime() > Date.now()) {
			this.imapImportState.state = ImportState.POSTPONED
			return { result: { state: this.imapImportState, remoteStateId: this.importImapAccountSyncState!._id } }
		}

		const imapAccount = importImapAccountToImapAccount(this.importImapAccountSyncState.imapAccount)
		const maxQuota = parseInt(this.importImapAccountSyncState.maxQuota)
		const imapMailboxStates = await this.getAllImapMailboxStates(this.importImapAccountSyncState.imapFolderSyncStateList)
		const imapSyncState = new ImapSyncState(imapAccount, maxQuota, imapMailboxStates)

		this.deduplicatedImportedAttachmentHashToFileId = await this.getImportedImapAttachmentHashToIdMap()

		const startImportResult = await this.imapImportSystemFacade.startImport(imapSyncState)

		if (startImportResult !== null) {
			this.imapImportState = new ImapImportState(ImportState.PAUSED)
			return Promise.resolve({ error: startImportResult, result: { state: this.imapImportState } })
		} else {
			this.imapImportState = new ImapImportState(ImportState.RUNNING)
			return Promise.resolve({ result: { state: this.imapImportState, remoteStateId: this.importImapAccountSyncState!._id } })
		}
	}

	async pauseImport(): Promise<ImapImportState> {
		if (this.importImapAccountSyncState !== null) {
			await this.imapImportSystemFacade.stopImport()
			await this.importImapFacade.pauseImapImport(this.importImapAccountSyncState._id)
			this.imapImportState = new ImapImportState(ImportState.PAUSED)
		}
		return Promise.resolve(this.imapImportState)
	}

	async postponeImport(postponedUntil: Date): Promise<ImapImportState> {
		await this.imapImportSystemFacade.stopImport()

		if (this.importImapAccountSyncState != null) {
			await this.importImapFacade.postponeImapImport(postponedUntil, this.importImapAccountSyncState?._id)
			this.imapImportState = new ImapImportState(ImportState.POSTPONED, postponedUntil)
		} else {
			this.imapImportState = new ImapImportState(ImportState.NOT_INITIALIZED)
		}

		return this.imapImportState
	}

	async deleteImport(importImapAccountSyncStateId?: IdTuple): Promise<boolean> {
		const importImapAccountSyncStateIdToDelete = importImapAccountSyncStateId ?? this.importImapAccountSyncState?._id
		if (importImapAccountSyncStateIdToDelete == null) {
			return Promise.resolve(false)
		}
		await this.importImapFacade.deleteImapImport(importImapAccountSyncStateIdToDelete)
		await this.imapImportSystemFacade.stopImport()
		this.importImapAccountSyncState = null
		this.importImapFolderSyncStates = undefined
		this.deduplicatedImportedAttachmentHashToFileId = new Map()
		this.importedMessageIds = new Set()
		return Promise.resolve(true)
	}

	async getImapMailboxesFromServer(imapAccount: ImapAccount): Promise<ImapGetMailboxResult> {
		return await this.imapImportSystemFacade.getImapMailboxesFromServer(imapAccount)
	}

	async getImportImapAccountSyncStatesForMailGroup(mailGroupId: Id): Promise<tutanotaTypeRefs.ImportImapAccountSyncState[]> {
		return Promise.resolve(this.importImapFacade.getImportImapAccountSyncStatesForMailGroup(mailGroupId))
	}

	async loadImportImapAccountSyncStateById(importImapAccountSyncStateId: IdTuple): Promise<tutanotaTypeRefs.ImportImapAccountSyncState | null> {
		return Promise.resolve(this.importImapFacade.getImportImapAccountSyncStateById(importImapAccountSyncStateId))
	}

	loadImapImportState(): Promise<ImapImportState> {
		return Promise.resolve(this.imapImportState)
	}

	async loadAllImportImapFolderSyncStates(importImapFolderSyncStateListId: Id): Promise<tutanotaTypeRefs.ImportImapFolderSyncState[]> {
		if (this.importImapAccountSyncState == null) {
			throw new ProgrammingError("ImportImapAccountSyncState not initialized!")
		}
		return this.importImapFacade.getAllImportImapFolderSyncStates(importImapFolderSyncStateListId)
	}

	private async getAllImapMailboxStates(importImapFolderSyncStateListId: Id): Promise<ImapMailboxState[]> {
		const imapMailboxStates: ImapMailboxState[] = []
		this.importImapFolderSyncStates = await this.loadAllImportImapFolderSyncStates(importImapFolderSyncStateListId)

		for (const folderSyncState of this.importImapFolderSyncStates) {
			const importedImapUidToImapMailId = new Map<number, ImapMailId>()
			const importedImapMails = await this.importImapFacade.getImportedMails(folderSyncState.importedMails)
			for (const importedImapMail of importedImapMails) {
				const imapUid = parseInt(importedImapMail.imapUid)
				const importedImapMailId = new ImapMailId(imapUid)
				if (importedImapMail.imapModSeq != null) {
					importedImapMailId.modSeq = BigInt(importedImapMail.imapModSeq)
				}
				importedImapMailId.messageId = importedImapMail.messageId
				this.importedMessageIds.add(importedImapMail.messageId)

				importedImapUidToImapMailId.set(imapUid, importedImapMailId)
			}

			const imapMailboxState = new ImapMailboxState(folderSyncState.path, importedImapUidToImapMailId)
			imapMailboxState.uidNext = folderSyncState.uidnext ? parseInt(folderSyncState.uidnext) : undefined
			imapMailboxState.uidValidity = folderSyncState.uidvalidity ? BigInt(folderSyncState.uidvalidity) : undefined
			imapMailboxState.highestModSeq = folderSyncState.highestmodseq ? BigInt(folderSyncState.highestmodseq) : null

			imapMailboxStates.push(imapMailboxState)
		}

		return imapMailboxStates
	}

	private async getImportedImapAttachmentHashToIdMap(): Promise<Map<string, MaybePromise<IdTuple>>> {
		const importedImapAttachmentHashToIdMap = new Map<string, MaybePromise<IdTuple>>()
		if (this.importImapAccountSyncState == null) {
			return importedImapAttachmentHashToIdMap
		}
		const importedImapAttachmentHashToIdMapList = await this.importImapFacade.getDeduplicatedImportedAttachmentsList(
			assertNotNull(this.importImapAccountSyncState._ownerGroup),
		)

		for (const importedImapAttachmentHashToId of importedImapAttachmentHashToIdMapList) {
			const imapAttachmentHash = importedImapAttachmentHashToId.attachmentHash
			const attachmentId = importedImapAttachmentHashToId.attachment
			importedImapAttachmentHashToIdMap.set(imapAttachmentHash, attachmentId)
		}

		return importedImapAttachmentHashToIdMap
	}

	private async performAttachmentDeduplication(imapMailAttachments: ImapMailAttachment[]) {
		const deduplicatedAttachments = imapMailAttachments.map(async (imapMailAttachment) => {
			// calculate fileHash to perform IMAP import attachment de-duplication
			const fileHash = uint8ArrayToString("utf-8", sha256Hash(imapMailAttachment.content))

			if (this.deduplicatedImportedAttachmentHashToFileId?.has(fileHash)) {
				const attachmentId = await this.deduplicatedImportedAttachmentHashToFileId.get(fileHash)
				if (attachmentId) {
					const imapImportTutanotaFileId: ImapImportTutanotaFileId = {
						_type: "ImapImportTutanotaFileId",
						_id: attachmentId,
					}
					return imapImportTutanotaFileId
				}
			}

			// eslint-disable-next-line no-async-promise-executor
			const deferredAttachmentId: Promise<IdTuple | undefined> = new Promise(async (resolve) => {
				this.deduplicatedImportedAttachmentHashToFileId = await this.getImportedImapAttachmentHashToIdMap()
				resolve(this.deduplicatedImportedAttachmentHashToFileId.get(fileHash))
			})

			this.deduplicatedImportedAttachmentHashToFileId?.set(fileHash, deferredAttachmentId)
			const importDataFile: ImapImportDataFile = {
				_type: "DataFile",
				name: imapMailAttachment.filename ?? fileHash,
				data: imapMailAttachment.content,
				size: imapMailAttachment.size,
				mimeType: imapMailAttachment.contentType,
				cid: imapMailAttachment.cid,
				fileHash: fileHash,
			}
			return importDataFile
		})

		return Promise.all(deduplicatedAttachments)
	}

	async onMailbox(imapMailbox: ImapMailbox, eventType: AdSyncEventType): Promise<void> {
		if (this.importImapAccountSyncState == null) {
			throw new ProgrammingError("onMailbox event received but importImapAccountSyncState not initialized!")
		}

		switch (eventType) {
			case AdSyncEventType.CREATE: {
				let parentFolderId = this.importImapAccountSyncState.rootImportMailFolder
				if (imapMailbox.parentFolder) {
					const parentFolderSyncState = getFolderSyncStateForMailboxPath(imapMailbox.parentFolder.path, this.importImapFolderSyncStates ?? [])
					parentFolderId = parentFolderSyncState?.mailFolder ? parentFolderSyncState.mailFolder : null
				}

				const newFolderSyncState = await this.importImapFacade.createImportMailFolder(
					imapMailbox,
					this.importImapAccountSyncState,
					parentFolderId,
					this.imapMailboxesToTutaFolders ?? undefined,
				)

				if (newFolderSyncState) {
					this.importImapFolderSyncStates?.push(newFolderSyncState)
					if (this.imapMailboxesToTutaFolders && !this.imapMailboxesToTutaFolders.has(imapMailbox.path)) {
						this.imapMailboxesToTutaFolders.set(imapMailbox.path, elementIdPart(newFolderSyncState.mailFolder))
					}
				}
				break
			}
			case AdSyncEventType.UPDATE:
				// TODO update mail folder through existing Tutanota API's
				break
			case AdSyncEventType.DELETE:
				// TODO delete mail folder through existing Tutanota API's
				break
		}

		return Promise.resolve()
	}

	async onMailboxStatus(imapMailboxStatus: ImapMailboxStatus): Promise<void> {
		if (this.importImapFolderSyncStates === undefined) {
			throw new ProgrammingError("onMailboxStatus event received but importImapFolderSyncStates not initialized!")
		}

		const folderSyncState = getFolderSyncStateForMailboxPath(imapMailboxStatus.path, this.importImapFolderSyncStates)
		if (folderSyncState) {
			const newFolderSyncState = await this.importImapFacade.updateImportImapFolderSyncState(imapMailboxStatus, folderSyncState)

			const index = this.importImapFolderSyncStates.findIndex((folderSyncState) => folderSyncState.path === newFolderSyncState.path)
			this.importImapFolderSyncStates[index] = newFolderSyncState
		}

		return Promise.resolve()
	}

	async onMultipleMails(imapMails: ImapMail[], eventType: AdSyncEventType) {
		if (isEmpty(imapMails)) {
			return Promise.resolve()
		}
		if (this.importImapFolderSyncStates === undefined) {
			throw new ProgrammingError("onMail event received but importImapFolderSyncStates not initialized!")
		}

		const folderSyncState = getFolderSyncStateForMailboxPath(getFirstOrThrow(imapMails).belongsToMailbox.path, this.importImapFolderSyncStates)
		const importMailParamsList: ImportMailParams[] = []
		for (const imapMail of imapMails) {
			if (folderSyncState) {
				const deduplicatedAttachments = imapMail.attachments ? await this.performAttachmentDeduplication(imapMail.attachments) : []
				const importMailParams = imapMailToImportMailParams(imapMail, folderSyncState._id, deduplicatedAttachments)
				// we don't want to import mails that are already imported
				// CREATE events are also triggered if the mail has been moved or copied
				const messageId = imapMail.envelope?.messageId
				if (messageId && !this.importedMessageIds.has(messageId)) {
					importMailParamsList.push(importMailParams)
				}
			}
		}
		switch (eventType) {
			case AdSyncEventType.CREATE: {
				this.importMailFacade.importMails(importMailParamsList, folderSyncState?._ownerGroup!).catch((error: Error) => {
					if (error instanceof SuspensionError) {
						this.postponeImport(new Date(Date.now() + (error.data ? parseInt(error.data) : DEFAULT_TUTANOTA_SERVER_POSTPONE_TIME)))
					} else {
						//FIXME: Keep this for now as there was no other error warning when failing.
						console.log("There was some other error while importing...", error)
					}
				})
				break
			}
			case AdSyncEventType.UPDATE:
				// TODO update mail properties through existing Tutanota API's (unread / read, etc.)
				break
			case AdSyncEventType.DELETE:
				// TODO delete mail through existing Tutanota API's
				break
		}

		return Promise.resolve()
	}

	async onPostpone(postponedUntil: number): Promise<void> {
		await this.postponeImport(new Date(postponedUntil))
		return Promise.resolve()
	}

	async onFinish(downloadedQuota: number): Promise<void> {
		this.imapImportState = new ImapImportState(ImportState.FINISHED)
		if (this.importImapAccountSyncState) {
			await this.importImapFacade.setAllImportImapFolderSyncStatesToFinished(this.importImapAccountSyncState._id)
		}
		return Promise.resolve()
	}

	onError(imapError: ImapError): Promise<void> {
		this.imapImportState = new ImapImportState(ImportState.NOT_INITIALIZED)
		console.error("IMAP error:", imapError)
		return Promise.resolve()
	}
}
