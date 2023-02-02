import { ImapImportSystemFacade } from "../../native/common/generatedipc/ImapImportSystemFacade.js"
import { ImapAccount, ImapSyncState } from "./adsync/ImapSyncState.js"
import { ImapAdSync } from "./adsync/ImapAdSync.js"
import { AdSyncEventListener, AdSyncEventType } from "./adsync/AdSyncEventListener.js"
import { ImapError, ImapErrorCause } from "./adsync/imapmail/ImapError.js"
import { ImapMail } from "../../api/common/utils/imapImportUtils/ImapMail.js"
import { ImapMailbox, ImapMailboxStatus } from "../../api/common/utils/imapImportUtils/ImapMailbox.js"
import { ApplicationWindow } from "../ApplicationWindow.js"
import { ImapGetMailboxResult } from "./adsync/imapmail/ImapGetMailboxResult"

export class DesktopImapImportSystemFacade implements ImapImportSystemFacade, AdSyncEventListener {
	constructor(private readonly win: ApplicationWindow) {}

	private imapAdSync?: ImapAdSync

	async startImport(imapSyncState: ImapSyncState): Promise<ImapError | null> {
		if (this.imapAdSync === undefined) {
			this.imapAdSync = new ImapAdSync(this)
		}
		const startResult = await this.imapAdSync?.startAdSync(imapSyncState).then((result) => result)
		return Promise.resolve(startResult)
	}

	async getImapMailboxesFromServer(imapAccount: ImapAccount): Promise<ImapGetMailboxResult> {
		if (this.imapAdSync === undefined) {
			this.imapAdSync = new ImapAdSync(this)
		}
		try {
			const mailboxes = await this.imapAdSync?.getImapMailboxesFromServer(imapAccount)
			return Promise.resolve(new ImapGetMailboxResult(mailboxes))
		} catch (e) {
			return Promise.resolve(new ImapGetMailboxResult(undefined, new ImapError(e, ImapErrorCause.LIST_MAILBOX_FAILED)))
		}
	}
	stopImport(): Promise<void> {
		this.imapAdSync?.stopAdSync()
		return Promise.resolve()
	}

	async onError(error: ImapError): Promise<void> {
		await this.win.imapImportFacade.onError(error)
	}

	async onFinish(downloadedQuota: number): Promise<void> {
		await this.win.imapImportFacade.onFinish(downloadedQuota)
	}

	async onMultipleMails(mails: ImapMail[], eventType: AdSyncEventType): Promise<void> {
		await this.win.imapImportFacade.onMultipleMails(mails, eventType)
	}

	async onMailbox(mailbox: ImapMailbox, eventType: AdSyncEventType): Promise<void> {
		await this.win.imapImportFacade.onMailbox(mailbox, eventType)
	}

	async onMailboxStatus(mailboxStatus: ImapMailboxStatus): Promise<void> {
		await this.win.imapImportFacade.onMailboxStatus(mailboxStatus)
	}

	async onPostpone(postponedUntil: number): Promise<void> {
		await this.win.imapImportFacade.onPostpone(postponedUntil)
	}
}
