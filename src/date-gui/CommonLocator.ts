import { WorkerClient } from "../main/WorkerClient"
import { FileController } from "../main/file/FileController"
import { CredentialsProvider } from "../main/misc/credentials/CredentialsProvider"
import {
	CommonSystemFacade,
	DesktopSystemFacade,
	InterWindowEventFacadeSendDispatcher,
	MobileContactsFacade,
	MobilePaymentsFacade,
	MobileSystemFacade,
	NativeCredentialsFacade,
	NativeFileApp,
	SearchTextInAppFacade,
	SettingsFacade,
	ThemeFacade,
} from "@tutao/native-bridge/common"
import { WebauthnClient } from "../main/misc/2fa/webauthn/WebauthnClient"
import { SystemPermissionHandler } from "../native-main/SystemPermissionHandler"
import { SecondFactorHandler } from "../main/misc/2fa/SecondFactorHandler"
import { PageContextLoginListener } from "../main/PageContextLoginListener"
import { NewsModel } from "../main/misc/news/NewsModel"
import { InfoMessageHandler } from "../main/gui/InfoMessageHandler"
import { EntityClient } from "@tutao/network"
import type { LoginFacade } from "../worker/facades/LoginFacade"
import type { CustomerFacade } from "../worker-lazy/CustomerFacade"
import type { GiftCardFacade } from "../worker-lazy/GiftCardFacade"
import type { GroupManagementFacade } from "../worker-lazy/GroupManagementFacade"
import type { ConfigurationDatabase } from "../worker-lazy/ConfigurationDatabase"
import type { CalendarFacade } from "../worker-lazy/CalendarFacade"
import type { MailFacade } from "../worker-lazy/MailFacade"
import type { ShareFacade } from "../worker-lazy/ShareFacade"
import type { CounterFacade } from "@tutao/network"
import type { BookingFacade } from "../worker-lazy/BookingFacade"
import type { MailAddressFacade } from "../worker-lazy/MailAddressFacade"
import type { BlobFacade } from "../worker-lazy/BlobFacade"
import type { UserManagementFacade } from "../worker-lazy/UserManagementFacade"
import { RecoverCodeFacade } from "../worker-lazy/RecoverCodeFacade"
import { ContactFacade } from "../worker-lazy/ContactFacade"
import { IServiceExecutor } from "@tutao/network"
import { CryptoFacade } from "../worker/facades/CryptoFacade"
import { WorkerFacade } from "../worker/facades/WorkerFacade"
import { WebsocketConnectivityModel } from "../main/misc/WebsocketConnectivityModel"
import type { MailboxDetail, MailboxModel } from "../main/mailFunctionality/MailboxModel"
import { EventController } from "../main/EventController"
import type { ContactModel } from "../main/contactsFunctionality/ContactModel"
import { ProgressTracker } from "../main/ProgressTracker"
import { LoginController } from "../main/LoginController"
import { Header } from "../main/gui/Header"
import { UsageTestController } from "@tutao/usagetests"
import { UsageTestModel } from "../main/misc/UsageTestModel"
import { WebMobileFacade } from "../native-main/WebMobileFacade"
import { OperationProgressTracker } from "../main/OperationProgressTracker"
import { DomainConfigProvider } from "../common/DomainConfigProvider"
import { MailAddressTableModel, UserInfo } from "../settings/mailaddress/MailAddressTableModel"
import { lazy } from "@tutao/utils"
import { Router } from "../main/gui/ScopedRouter"
import { NativeInterfaceMain } from "../native-main/NativeInterfaceMain"
import { NativePushServiceApp } from "../native-main/NativePushServiceApp"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { SendMailModel } from "../mail-editor/SendMailModel"
import { RecipientsSearchModel } from "../main/misc/RecipientsSearchModel"
import type { CalendarInfo, CalendarModel } from "./calendar/model/CalendarModel.js"
import type { CalendarEventModel, CalendarOperation } from "./calendar/gui/eventeditor-model/CalendarEventModel.js"
import type { CalendarEventPreviewViewModel } from "./calendar/gui/eventpopup/CalendarEventPreviewViewModel.js"
import { RecipientsModel } from "../main/RecipientsModel"
import { ThemeController } from "../main/gui/ThemeController"
import { WorkerRandomizer } from "../worker/workerInterfaces"
import { CommonSearchModel } from "../search/CommonSearchModel"
import { DeviceConfig } from "../main/misc/DeviceConfig"
import type { CalendarContactPreviewViewModel } from "./calendar/gui/eventpopup/CalendarContactPreviewViewModel.js"
import { SyncTracker } from "../main/SyncTracker"
import { KeyVerificationFacade } from "../worker-lazy/KeyVerificationFacade"
import { SearchToken } from "../common/utils/QueryTokenUtils"
import type { CalendarInviteHandler } from "../calendar-view/CalendarInvites"
import { GroupSettingsModel } from "../sharing/model/GroupSettingsModel"
import { PublicEncryptionKeyProvider } from "../worker/facades/PublicEncryptionKeyProvider"
import { IdentityKeyCreator } from "../worker-lazy/IdentityKeyCreator"
import { PublicIdentityKeyProvider } from "../worker/facades/PublicIdentityKeyProvider"
import type { WhitelabelThemeGenerator } from "../main/gui/WhitelabelThemeGenerator"
import { LoginViewModel } from "../login/LoginViewModel"
import { DriveFacade } from "../worker-lazy/DriveFacade"
import { TransferProgressDispatcher } from "../main/TransferProgressDispatcher"
import { CalendarEventUpdateCoordinator } from "./calendar/model/CalendarEventUpdateCoordinator"
import { ExposedCacheStorage } from "@tutao/local-store"

export interface CommonLocator {
	worker: WorkerClient
	fileController: FileController
	credentialsProvider: CredentialsProvider
	searchTextFacade: SearchTextInAppFacade
	interWindowEventSender: InterWindowEventFacadeSendDispatcher
	webAuthn: WebauthnClient
	systemPermissionHandler: SystemPermissionHandler
	secondFactorHandler: SecondFactorHandler
	loginListener: PageContextLoginListener
	newsModel: NewsModel
	search: CommonSearchModel
	infoMessageHandler: InfoMessageHandler
	desktopSettingsFacade: SettingsFacade
	desktopSystemFacade: DesktopSystemFacade
	themeController: ThemeController
	whitelabelThemeGenerator: WhitelabelThemeGenerator

	entityClient: EntityClient
	loginFacade: LoginFacade
	customerFacade: CustomerFacade
	giftCardFacade: GiftCardFacade
	groupManagementFacade: GroupManagementFacade
	configFacade: ConfigurationDatabase
	calendarFacade: CalendarFacade
	mailFacade: MailFacade
	shareFacade: ShareFacade
	counterFacade: CounterFacade
	bookingFacade: BookingFacade
	mailAddressFacade: MailAddressFacade
	keyVerificationFacade: KeyVerificationFacade
	publicEncryptionKeyProvider: PublicEncryptionKeyProvider
	publicIdentityKeyProvider: PublicIdentityKeyProvider
	blobFacade: BlobFacade
	userManagementFacade: UserManagementFacade
	recoverCodeFacade: RecoverCodeFacade
	contactFacade: ContactFacade
	serviceExecutor: IServiceExecutor
	cryptoFacade: CryptoFacade
	cacheStorage: ExposedCacheStorage
	workerFacade: WorkerFacade
	random: WorkerRandomizer
	connectivityModel: WebsocketConnectivityModel
	identityKeyCreator: IdentityKeyCreator
	driveFacade: DriveFacade

	mailboxModel: MailboxModel

	calendarModel(): Promise<CalendarModel>

	calendarEventUpdateCoordinator(): Promise<CalendarEventUpdateCoordinator>

	readonly calendarInviteHandler: () => Promise<CalendarInviteHandler>

	eventController: EventController
	contactModel: ContactModel
	progressTracker: ProgressTracker
	syncTracker: SyncTracker
	logins: LoginController
	header: Header
	usageTestController: UsageTestController
	usageTestModel: UsageTestModel
	webMobileFacade: WebMobileFacade
	operationProgressTracker: OperationProgressTracker
	transferProgressDispatcher: TransferProgressDispatcher
	Const: Record<string, any>

	domainConfigProvider(): DomainConfigProvider

	loginViewModelFactory(): Promise<lazy<LoginViewModel>>

	showSetupWizard(): void

	mailAddressTableModelForOwnMailbox(): Promise<MailAddressTableModel>

	mailAddressTableModelForAdmin(mailGroupId: Id, userId: Id, userInfo: UserInfo): Promise<MailAddressTableModel>

	sendMailModel(mailboxDetails: MailboxDetail, mailboxProperties: tutanotaTypeRefs.MailboxProperties): Promise<SendMailModel>

	recipientsModel(): Promise<RecipientsModel>

	recipientsSearchModel(): Promise<RecipientsSearchModel>

	readonly groupSettingsModel: lazy<Promise<GroupSettingsModel>>

	initialized: Promise<void>
	throttledRouter: lazy<Router>

	// calendar-related
	calendarEventModel(
		editMode: CalendarOperation,
		event: Partial<tutanotaTypeRefs.CalendarEvent>,
		mailboxDetail: MailboxDetail,
		mailboxProperties: tutanotaTypeRefs.MailboxProperties,
		responseTo: tutanotaTypeRefs.Mail | null,
	): Promise<CalendarEventModel | null>

	calendarEventPreviewModel(
		selectedEvent: tutanotaTypeRefs.CalendarEvent,
		calendars: ReadonlyMap<string, CalendarInfo>,
		highlightedTokens: readonly SearchToken[],
	): Promise<CalendarEventPreviewViewModel>

	calendarContactPreviewModel(
		event: tutanotaTypeRefs.CalendarEvent,
		contact: tutanotaTypeRefs.Contact,
		canEdit: boolean,
	): Promise<CalendarContactPreviewViewModel>

	// native
	native: NativeInterfaceMain
	commonSystemFacade: CommonSystemFacade
	themeFacade: ThemeFacade
	pushService: NativePushServiceApp
	fileApp: NativeFileApp
	systemFacade: MobileSystemFacade
	mobileContactsFacade: MobileContactsFacade
	nativeCredentialsFacade: NativeCredentialsFacade
	mobilePaymentsFacade: MobilePaymentsFacade
	deviceConfig: DeviceConfig

	updateClients(): Promise<void>
}

export let locator: CommonLocator = new Proxy<CommonLocator>({} as unknown as CommonLocator, {
	get: (_: object, property: string) => {
		throw new Error("Common locator must be initialized first")
	},
})

export function initCommonLocator(loc: CommonLocator) {
	locator = loc
}
