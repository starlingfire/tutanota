import m, { Children } from "mithril"
import { ImapImportData, showAddImapImportWizard } from "./AddImapImportWizard.js"
import { assertMainOrNode } from "@tutao/app-env"
import { UpdatableSettingsViewer } from "../../../common/settings/Interfaces"
import { entityUpdateUtils, tutanotaTypeRefs } from "@tutao/typerefs"
import { lang } from "../../../common/misc/LanguageViewModel"
import { IconButton } from "../../../common/gui/base/IconButton"
import { Icons } from "../../../common/gui/base/icons/Icons"
import { ButtonSize } from "../../../common/gui/base/ButtonSize"
import { theme } from "../../../common/gui/theme"
import { ImapImportState, ImportState } from "../../../common/api/common/utils/imapImportUtils/ImapImportUtils"
import { ImapImportController } from "../../native/main/ImapImportController"
import { BannerType, InfoBanner } from "../../../common/gui/base/InfoBanner"
import { TitleSection } from "../../../common/gui/base/TitleSection"
import { PrimaryButton } from "../../../common/gui/base/buttons/VariantButtons"
import { mailLocator } from "../../mailLocator"
import { FolderSystem } from "../../../common/api/common/mail/FolderSystem"
import { Icon, IconSize } from "../../../common/gui/base/Icon"
import { getMailboxName } from "../../../common/mailFunctionality/SharedMailUtils"
import { assertNotNull } from "@tutao/utils"
import { MenuTitle } from "../../../common/gui/titles/MenuTitle"

assertMainOrNode()

class ImapImportSettingsViewer implements UpdatableSettingsViewer {
	private imapImportState: ImapImportState
	private imapImportController: ImapImportController | null = null

	constructor() {
		this.imapImportState = new ImapImportState(ImportState.NOT_INITIALIZED)
	}

	async oninit() {
		await this.updateUiState()
		this.imapImportController = await mailLocator.imapImportController()
		this.imapImportState = await this.imapImportController.initImapAccountSyncStates()
		m.redraw()
	}

	view(): Children {
		const hasActiveSync = this.imapImportController?.shouldRenderCancelButton() ?? false
		return this.imapImportController !== null
			? [
					m(
						".fill-absolute.scroll.plr-24.pb-48",
						{
							style: {
								backgroundColor: theme.surface_container,
								gap: "16px",
								display: "flex",
								flexDirection: "column",
							},
						},
						[
							this.renderTitleSection(),
							hasActiveSync ? this.renderActiveSyncTitle() : this.renderInfo(),
							this.renderSyncProgress(this.imapImportController, this.getImapImportData()),
							this.renderButton(this.getImapImportData()),
						],
					),
				]
			: []
	}

	private getImapImportData() {
		// FIXME:Delete these default credentials
		const imapImportData: ImapImportData = {
			imapAccountHost: "localhost",
			imapAccountPort: parseInt("143"),
			imapAccountUsername: "user@test.com",
			imapAccountPassword: "password",
			rootImportMailFolderName: "root",
			imapImportState: this.imapImportState,
			matchImportFoldersToTutanotaFolders: false,
			isModifyingExistingImport: false,
			isImapServerSupportingOAuth: false,
			revealImapAccountPassword: false,
			addLabelToImportedMails: false,
			imapSyncLabelData: null,
			imapMailboxes: [],
			folderSystem: new FolderSystem([]),
		}

		return imapImportData
	}

	private renderTitleSection(): Children {
		return m("", [
			m(TitleSection, {
				icon: Icons.DownloadOutline,
				title: lang.get("imapSync_title"),
				subTitle: lang.get("imapSyncInfo_msg"),
			}),
		])
	}

	private renderInfo(): Children {
		return m(InfoBanner, {
			message: "imapNoSyncActive_msg",
			icon: Icons.InfoFilled,
			type: BannerType.SettingsInfo,
			buttons: [],
		})
	}

	private renderActiveSyncTitle(): Children {
		return m(MenuTitle, { content: lang.getTranslationText("imapImportActiveSync_label") })
	}

	private renderSyncProgress(imapAccountController: ImapImportController, imapImportData: ImapImportData) {
		if (!imapAccountController.shouldRenderCancelButton()) {
			return null
		}

		const buttons: any[] = []
		if (imapAccountController.shouldRenderPauseButton()) {
			buttons.push(
				m(IconButton, {
					title: "pauseImapImport_action",
					icon: Icons.PauseOutline,
					size: ButtonSize.Normal,
					click: () => {
						imapAccountController.pauseImport().then(() => this.updateUiState())
					},
				}),
			)
		}
		if (imapAccountController.shouldRenderResumeButton()) {
			buttons.push(
				m(IconButton, {
					title: "resumeMailImport_action",
					icon: Icons.PlayOutline,
					size: ButtonSize.Normal,
					click: () => {
						imapAccountController.continueImport(imapAccountController.getActiveImportRemoteStateId()!).then(() => this.updateUiState())
					},
				}),
			)
		}
		if (imapAccountController.shouldRenderCancelButton()) {
			buttons.push(
				m(IconButton, {
					title: "cancel_action",
					icon: Icons.X,
					size: ButtonSize.Normal,
					click: () => {
						imapAccountController.deleteImport().then(() => this.updateUiState())
					},
				}),
			)
		}

		let syncMessage = lang.getTranslation("imapSyncInProgressInfo_msg")
		if (this.imapImportState.state === ImportState.POSTPONED) {
			syncMessage = lang.getTranslation("imapSyncPostponed_msg", { "{postponedUntil}": this.imapImportState.postponedUntil.toLocaleTimeString() })
		}
		const mailboxDetail = assertNotNull(this.imapImportController?.getActiveImportMailboxDetail())
		const destinationTutaMailbox = getMailboxName(mailLocator.logins, mailboxDetail)
		const syncSourceAndDestinationMessage = lang.getTranslation("imapSyncInProgressAccounts_msg", {
			"{sourceAddress}": imapImportData.imapAccountUsername,
			"{tutaMailbox}": destinationTutaMailbox,
		})
		return m(".nav-bg.border-radius.flex.items-center.justify-between.p-16.surface-background", [
			m(".flex.items-center.gap-16", [
				m(Icon, {
					icon: Icons.Sync,
					size: IconSize.PX24,
					style: {
						fill: theme.on_surface,
					},
				}),
				m(".pl-4.pr-32.flex.items-base.flex-column", [m("", syncSourceAndDestinationMessage.text), m(".small", syncMessage.text)]),
			]),
			m(".flex.items-center.gap-16", [...buttons]),
		])
	}

	private renderButton(imapImportData: ImapImportData): Children {
		return m(
			".flex-end.mt-8",
			m(PrimaryButton, {
				width: "flex",
				label: "imapSyncStart_action",
				onclick: () => showAddImapImportWizard(imapImportData).then(() => m.redraw()),
			}),
		)
	}

	private async updateUiState() {
		this.imapImportState = await (await mailLocator.imapImportController()).loadImapImportState()
		await (await mailLocator.imapImportController()).updateFolderSyncProgressForActiveImport()
		m.redraw()
	}

	async entityEventsReceived(updates: ReadonlyArray<entityUpdateUtils.EntityUpdateData>): Promise<void> {
		for (const update of updates) {
			if (
				entityUpdateUtils.isUpdateForTypeRef(tutanotaTypeRefs.ImportImapAccountSyncStateTypeRef, update) ||
				entityUpdateUtils.isUpdateForTypeRef(tutanotaTypeRefs.ImportImapFolderSyncStateTypeRef, update)
			) {
				await this.updateUiState()
				m.redraw()
			}
		}
	}
}

export default ImapImportSettingsViewer
