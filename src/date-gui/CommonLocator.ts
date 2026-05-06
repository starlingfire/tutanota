import { WorkerClient } from "@tutao/main"
import { FileController } from "@tutao/main"
import { CredentialsProvider } from "@tutao/main"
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
import { WebauthnClient } from "@tutao/main"
import { SystemPermissionHandler } from "@tutao/native-main"
import { SecondFactorHandler } from "@tutao/main"
import { PageContextLoginListener } from "@tutao/main"
import { NewsModel } from "@tutao/main"
import { InfoMessageHandler } from "@tutao/main"
import { EntityClient } from "@tutao/network"
import type { LoginFacade } from "@tutao/worker"
import type { CustomerFacade } from "@tutao/worker-lazy"
import type { GiftCardFacade } from "@tutao/worker-lazy"
import type { GroupManagementFacade } from "@tutao/worker-lazy"
import type { ConfigurationDatabase } from "@tutao/worker-lazy"
import type { CalendarFacade } from "@tutao/worker-lazy"
import type { MailFacade } from "@tutao/worker-lazy"
import type { ShareFacade } from "@tutao/worker-lazy"
import type { CounterFacade } from "@tutao/network"
import type { BookingFacade } from "@tutao/worker-lazy"
import type { MailAddressFacade } from "@tutao/worker-lazy"
import type { BlobFacade } from "@tutao/worker-lazy"
import type { UserManagementFacade } from "@tutao/worker-lazy"
import { RecoverCodeFacade } from "@tutao/worker-lazy"
import { ContactFacade } from "@tutao/worker-lazy"
import { IServiceExecutor } from "@tutao/network"
import { CryptoFacade } from "@tutao/worker"
import { WorkerFacade } from "@tutao/worker"
import { WebsocketConnectivityModel } from "@tutao/main"
import type { MailboxDetail, MailboxModel } from "@tutao/main"
import { EventController } from "@tutao/main"
import type { ContactModel } from "@tutao/main"
import { ProgressTracker } from "@tutao/main"
import { LoginController } from "@tutao/main"
import { Header } from "@tutao/main"
import { UsageTestController } from "@tutao/usagetests"
import { UsageTestModel } from "@tutao/main"
import { WebMobileFacade } from "@tutao/native-main"
import { OperationProgressTracker } from "@tutao/main"
import { DomainConfigProvider } from "@tutao/common"
import { MailAddressTableModel, UserInfo } from "@tutao/settings"
import { lazy } from "@tutao/utils"
import { Router } from "@tutao/main"
import { NativeInterfaceMain } from "@tutao/native-main"
import { NativePushServiceApp } from "@tutao/native-main"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { SendMailModel } from "@tutao/mail-editor"
import { RecipientsSearchModel } from "@tutao/main"
import type { CalendarInfo, CalendarModel } from "./calendar/model/CalendarModel.js"
import type { CalendarEventModel, CalendarOperation } from "./calendar/gui/eventeditor-model/CalendarEventModel.js"
import type { CalendarEventPreviewViewModel } from "./calendar/gui/eventpopup/CalendarEventPreviewViewModel.js"
import { RecipientsModel } from "@tutao/main"
import { ThemeController } from "@tutao/main"
import { WorkerRandomizer } from "@tutao/worker"
import { CommonSearchModel } from "@tutao/search"
import { DeviceConfig } from "@tutao/main"
import type { CalendarContactPreviewViewModel } from "./calendar/gui/eventpopup/CalendarContactPreviewViewModel.js"
import { SyncTracker } from "@tutao/main"
import { KeyVerificationFacade } from "@tutao/worker-lazy"
import { SearchToken } from "@tutao/common"
import type { CalendarInviteHandler } from "@tutao/calendar-view"
import { GroupSettingsModel } from "@tutao/sharing"
import { PublicEncryptionKeyProvider } from "@tutao/worker"
import { IdentityKeyCreator } from "@tutao/worker-lazy"
import { PublicIdentityKeyProvider } from "@tutao/worker"
import type { WhitelabelThemeGenerator } from "@tutao/main"
import { LoginViewModel } from "@tutao/login"
import { DriveFacade } from "@tutao/worker-lazy"
import { TransferProgressDispatcher } from "@tutao/main"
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
