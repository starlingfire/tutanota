import { assertMainOrNode, ImportImapFolderSyncStatus } from "@tutao/app-env"
import { MailModel } from "../../mail/model/MailModel"
import { MailboxDetail, MailboxModel } from "../../../common/mailFunctionality/MailboxModel"
import { ImapImporter, InitializeImapImportParams } from "../../workerUtils/imapimport/ImapImporter"
import { assertNotNull, first } from "@tutao/utils"
import { getElementId, tutanotaTypeRefs } from "@tutao/typerefs"
import { EntityClient } from "../../../common/api/common/EntityClient"
import { ImapImportState, ImportState } from "../../../common/api/common/utils/imapImportUtils/ImapImportUtils"
import { OauthFacade } from "../../../common/native/common/generatedipc/OauthFacade"
import { ImapAccount } from "../../../common/desktop/imapimport/adsync/ImapSyncState"
import { ImapMailbox } from "../../../common/api/common/utils/imapImportUtils/ImapMailbox"

assertMainOrNode()

type ActiveImport = {
	mailGroupId: Id
	remoteStateId?: IdTuple
	imapImportState: ImapImportState
	syncProgress: { completed: number; total: number } | null
}

export class ImapImportController {
	public mailboxDetails: MailboxDetail[] = []
	public selectedMailBoxDetail: MailboxDetail | null = null
	private activeImport: ActiveImport | null = null
	constructor(
		private readonly imapImporter: ImapImporter,
		private readonly mailModel: MailModel,
		private readonly mailboxModel: MailboxModel,
		private readonly entityClient: EntityClient,
		private readonly oauthFacade: OauthFacade,
	) {}

	async initializeImport(initializeImportParams: InitializeImapImportParams) {
		const { result } = await this.imapImporter.initializeImport(initializeImportParams)
		this.activeImport = {
			mailGroupId: initializeImportParams.mailGroupId,
			imapImportState: result.state,
			remoteStateId: result.remoteStateId,
			syncProgress: null,
		}
		return this.activeImport
	}

	async continueImport(imapAccountSyncStateId: IdTuple) {
		return await this.imapImporter.continueImport(imapAccountSyncStateId)
	}

	async pauseImport() {
		if (this.activeImport) {
			this.activeImport!.imapImportState = await this.imapImporter.pauseImport()
			return this.activeImport
		} else {
			await this.initImapAccountSyncStates()
			return this.activeImport
		}
	}

	async deleteImport() {
		const isRemoved = await this.imapImporter.deleteImport(this.activeImport?.remoteStateId)
		if (isRemoved) {
			this.activeImport = null
		}
		return isRemoved
	}

	async openOauthAuthenticationWindow(url: string, redirectUrl: string) {
		return await this.oauthFacade.openOauthWindow(url, redirectUrl)
	}

	async loadImapImportState() {
		const imapImportState = await this.imapImporter.loadImapImportState()
		if (this.activeImport) {
			this.activeImport.imapImportState = imapImportState
		}
		return imapImportState
	}

	async updateFolderSyncProgressForActiveImport() {
		if (this.activeImport && this.activeImport.remoteStateId) {
			this.activeImport.syncProgress = await this.estimateFolderSyncProgressForAccountSyncState(this.activeImport.remoteStateId)
		}
	}

	async estimateFolderSyncProgressForAccountSyncState(imapAccountSyncStateId: IdTuple) {
		const imapAccountSyncState = await this.entityClient.load(tutanotaTypeRefs.ImportImapAccountSyncStateTypeRef, imapAccountSyncStateId)
		const imapFolderSyncStates = await this.entityClient.loadAll(
			tutanotaTypeRefs.ImportImapFolderSyncStateTypeRef,
			imapAccountSyncState.imapFolderSyncStateList,
		)
		const completedImapFolderSyncStates = imapFolderSyncStates.filter((syncState) => syncState.status === ImportImapFolderSyncStatus.Finished)
		return { completed: completedImapFolderSyncStates.length, total: imapFolderSyncStates.length }
	}

	shouldRenderPauseButton() {
		return (
			this.activeImport &&
			(this.activeImport.imapImportState.state === ImportState.RUNNING || this.activeImport.imapImportState.state === ImportState.POSTPONED)
		)
	}

	shouldRenderResumeButton() {
		return this.activeImport && this.activeImport.imapImportState.state === ImportState.PAUSED
	}

	shouldRenderCancelButton() {
		return (
			this.activeImport &&
			(this.activeImport.imapImportState.state === ImportState.RUNNING ||
				this.activeImport.imapImportState.state === ImportState.POSTPONED ||
				this.activeImport.imapImportState.state === ImportState.PAUSED)
		)
	}

	getSyncPercentageForActiveImport() {
		if (this.activeImport && this.activeImport.syncProgress) {
			console.log("Sync progress: " + this.activeImport.syncProgress.completed + "/" + this.activeImport.syncProgress.total)
			return (this.activeImport.syncProgress?.completed / this.activeImport.syncProgress?.total) * 100
		}
		return 0
	}

	getActiveImportRemoteStateId() {
		return this.activeImport?.remoteStateId
	}

	getActiveImportMailboxDetail() {
		return this.mailboxDetails.find((mailboxDetail) => mailboxDetail.mailGroupInfo.group === this.activeImport?.mailGroupId)
	}

	async getImapMailboxesFromServer(imapAccount: ImapAccount) {
		return await this.imapImporter.getImapMailboxesFromServer(imapAccount)
	}

	getFolderSystemForSelectedMailbox() {
		return assertNotNull(this.mailModel.getFolderSystemByGroupId(this.selectedMailBoxDetail!.mailbox._ownerGroup!))
	}

	async constructImapMailboxesToTutaFoldersMap(imapMailboxes: ReadonlyArray<ImapMailbox>): Promise<Map<string, Id>> {
		const imapMailboxesToTutaFolders = new Map<string, Id>()
		const folderSystem = this.getFolderSystemForSelectedMailbox()
		for (const imapMailbox of imapMailboxes) {
			if (imapMailbox.specialUse) {
				const systemFolderType = ImapMailbox.getSpecialUseAsSystemFolderType(imapMailbox)
				if (systemFolderType !== null) {
					const systemFolder = assertNotNull(folderSystem.getSystemFolderByType(systemFolderType))
					imapMailboxesToTutaFolders.set(imapMailbox.path, getElementId(systemFolder))
				}
			}
			const customFolders = folderSystem.getCustomFoldersOfParent(null)
			const matchingFolder = customFolders.find((customFolder) => imapMailbox.name && customFolder.name === imapMailbox.name)
			if (imapMailbox.name && matchingFolder) {
				imapMailboxesToTutaFolders.set(imapMailbox.name, getElementId(matchingFolder))
			}
		}
		return imapMailboxesToTutaFolders
	}

	async initImapAccountSyncStates(): Promise<ImapImportState> {
		this.mailboxDetails = await this.mailboxModel.getMailboxDetails()
		this.selectedMailBoxDetail = first(this.mailboxDetails)

		for (const mailboxDetail of this.mailboxDetails) {
			const mailbox = mailboxDetail.mailbox

			if (mailbox.imapAccountSyncStates) {
				const importImapAccountSyncStates = await this.entityClient.loadAll(
					tutanotaTypeRefs.ImportImapAccountSyncStateTypeRef,
					mailbox.imapAccountSyncStates,
				)
				const imapAccountSyncState = first(importImapAccountSyncStates)
				if (imapAccountSyncState) {
					this.activeImport = {
						remoteStateId: imapAccountSyncState._id,
						imapImportState: new ImapImportState(ImportState.RUNNING),
						mailGroupId: mailbox._ownerGroup!,
						syncProgress: await this.estimateFolderSyncProgressForAccountSyncState(imapAccountSyncState._id),
					}
				}
			}
		}

		return this.activeImport?.imapImportState ?? new ImapImportState(ImportState.NOT_INITIALIZED)
	}

	onNewMailboxSelected(newMailboxDetail: MailboxDetail) {
		this.selectedMailBoxDetail = newMailboxDetail
	}
}
