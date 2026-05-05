import o from "@tutao/otest"
import "./main/misc/WebsocketConnectivityModelTest"
import "./restClient/RestErrorTest.js"
import "./app-env/TutanotaErrorTest.js"
import "./common/mail/CommonMailUtilsTest.js"
import "./common/utils/BirthdayUtilsTest.js"
import "./common/utils/CommonFormatterTest.js"
import "./typerefs/EntityUtilsTest.js"
import "./typerefs/EntityFunctionsTest.js"
import "./common/utils/FileUtilsTest.js"
import "./common/utils/LoggerTest.js"
import "./common/utils/PlainTextSearchTest.js"
import "./main/EntropyCollectorTest.js"
import "./main/SyncTrackerTest.js"
import "./instance-pipeline/CompressionTest.js"
import "./worker/EventBusClientTest.js"
import "./worker/EventBusEventCoordinatorTest.js"
import "./restClient/SuspensionHandlerTest"
import "./worker/UrlifierTest.js"
import "./network/crypto/AsymmetricCryptoFacadeTest.js"
import "./worker/crypto/CompatibilityTest.js"
import "./instance-pipeline/CryptoMapperTest.js"
import "./network/crypto/CryptoFacadeTest.js"
import "./instance-pipeline/CryptoWrapperTest.js"
import "./instance-pipeline/EntityAdapterTest.js"
import "./instance-pipeline/ModelMapperTest.js"
import "./instance-pipeline/ModelMapperTransformationsTest.js"
import "./instance-pipeline/TypeMapperTest.js"
import "./instance-pipeline/ApplicationTypesFacadeTest.js"
import "./network/facades/BlobAccessTokenFacadeTest.js"
import "./worker/facades/BlobFacadeTest.js"
import "./worker/facades/CalendarFacadeTest.js"
import "./worker/facades/ConfigurationDbTest.js"
import "./worker/facades/ContactFacadeTest.js"
import "./worker/facades/DriveFacadeTest.js"
import "./network/facades/lazy/GroupManagementFacadeTest.js"
import "./network/crypto/facades/AdminKeyLoaderFacadeTest.js"
import "./worker/facades/IdentityKeyCreatorTest.js"
import "./network/crypto/facades/KeyAuthenticationFacadeTest.js"
import "./network/crypto/facades/KeyCacheTest.js"
import "./network/crypto/facades/KeyLoaderFacadeTest.js"
import "./network/crypto/facades/KeyRotationFacadeTest.js"
import "./network/crypto/facades/KyberFacadeTest.js"
import "./network/LoginFacadeTest.js"
import "./worker/facades/MailAddressFacadeTest.js"
import "./worker/facades/CustomerFacadeTest.js"
import "./worker/facades/MailExportFacadeTest.js"
import "./worker/facades/MailExportTokenFacadeTest.js"
import "./worker/facades/MailFacadeTest.js"
import "./network/crypto/facades/PQFacadeTest.js"
import "./network/crypto/facades/PQMessageTest.js"
import "./network/crypto/facades/PublicEncryptionKeyProviderTest.js"
import "./network/crypto/facades/PublicEncryptionKeyCacheTest.js"
import "./network/crypto/facades/PublicIdentityKeyProviderTest.js"
import "./network/offline/IdentityKeyTrustDatabaseTest.js"
import "./network/crypto/facades/RolloutFacadeTest.js"
import "./worker/facades/RsaPqPerformanceTest.js"
import "./network/UserFacadeTest.js"
import "./network/crypto/facades/PublicKeySignatureFacadeTest.js"
import "./network/crypto/facades/InstanceSessionKeysCacheTest.js"
import "./pdf/invoicegen/PdfInvoiceGeneratorTest.js"
import "./pdf/invoicegen/XRechnungInvoiceGeneratorTest.js"
import "./pdf/DeflaterTest.js"
import "./pdf/PdfDocumentTest.js"
import "./pdf/PdfObjectTest.js"
import "./pdf/PdfWriterTest.js"
import "./worker/rest/CacheStorageProxyTest.js"
import "./worker/rest/CborDateEncoderTest.js"
import "./network/offline/CustomCacheHandlerTest.js"
import "./worker/rest/EntityRestCacheTest.js"
import "./network/EntityRestClientTest.js"
import "./worker/rest/EphemeralCacheStorageTest.js"
import "./typerefs/PatchGeneratorTest.js"
import "./network/ServiceExecutorTest.js"
import "./worker-search/BulkMailLoaderTest.js"
import "./worker-search/ContactIndexerTest.js"
import "./worker-search/EventQueueTest.js"
import "./worker-search/IndexUtilsTest.js"
import "./worker-search/IndexerCoreTest.js"
import "./worker-search/IndexedDbIndexerTest.js"
import "./worker-search/MailIndexerTest.js"
import "./worker-search/IndexedDbMailIndexerBackendTest.js"
import "./worker-search/IndexedDbSearchFacadeTest.js"
import "./worker-search/SearchIndexEncodingTest.js"
import "./worker-search/SuggestionFacadeTest.js"
import "./serviceworker/SwTest.js"
import "./network/crypto/facades/lazy/KeyVerificationFacadeTest.js"
import "./worker/utils/SleepDetectorTest.js"
import "./worker/utils/spamClassification/HashingVectorizerTest.js"
import "./worker/utils/spamClassification/SpamClassifierDataDealerTest.js"
import "./worker/utils/spamClassification/PreprocessPatternsTest.js"
import "./date-gui/AlarmSchedulerTest.js"
import "./date-gui/CalendarAgendaViewTest.js"
import "./date-gui/CalendarGuiUtilsTest.js"
import "./date-gui/CalendarImporterTest.js"
import "./date-gui/CalendarInvitesTest.js"
import "./date-gui/CalendarModelTest.js"
import "./date-gui/CalendarEventUpdateCoordinatorTest.js"
import "./date-gui/calendar/gui/ImportExportUtilsTest.js"
import "./date-gui/CalendarParserTest.js"
import "./date-gui/CalendarUtilsTest.js"
import "./date-gui/CalendarViewModelTest.js"
import "./date-gui/EventDragHandlerTest.js"
import "./date-gui/calendar/eventeditor/CalendarEventAlarmModelTest.js"
import "./date-gui/calendar/eventeditor/CalendarEventModelTest.js"
import "./date-gui/calendar/eventeditor/CalendarEventWhenModelTest.js"
import "./date-gui/calendar/eventeditor/CalendarEventWhoModelTest.js"
import "./date-gui/calendar/eventeditor/CalendarNotificationModelTest.js"
import "./date-gui/CalendarEventsRepositoryTest.js"
import "./contacts/ContactListEditorTest.js"
import "./contacts/ContactMergeUtilsTest.js"
import "./contacts/ContactUtilsTest.js"
import "./contacts/VCardExporterTest.js"
import "./contacts/VCardImporterTest.js"
import "./drive/DriveViewModelTest.js"
import "./drive/DriveMimeUtilsTest.js"
import "./file/FileControllerTest.js"
import "./main/gui/ColorTest.js"
import "./main/gui/GuiUtilsTest.js"
import "./main/gui/ScopedRouterTest.js"
import "./main/gui/ThemeControllerTest.js"
import "./main/animation/AnimationsTest.js"
import "./gui-base/QrCodeScannerTest.js"
import "./gui-base/WizardDialogNTest.js"
import "./login/LoginViewModelTest.js"
import "./login/PostLoginUtilsTest.js"
import "./main/mail/InboxRuleHandlerTest.js"
import "./main/mail/ProcessInboxHandlerTest.js"
import "./main/mail/KnowledgeBaseSearchFilterTest.js"
import "./main/mail/MailModelTest.js"
import "./main/mail/MailUtilsSignatureTest.js"
import "./main/mail/SendMailModelTest.js"
import "./main/mail/TemplateSearchFilterTest.js"
import "./mail-view/export/BundlerTest.js"
import "./mail-view/export/ExporterTest.js"
import "./main/mail/model/ConversationListModelTest.js"
import "./main/mail/model/FolderSystemTest.js"
import "./main/mail/model/MailListModelTest.js"
import "./mail-view/ConversationViewModelTest.js"
import "./mail-view/MailViewModelTest.js"
import "./mail-view/MailViewerViewModelTest.js"
import "./app-env/ClientDetectorTest.js"
import "./main/misc/DeviceConfigTest.js"
import "./main/misc/FormatValidatorTest.js"
import "./main/misc/FormatterTest.js"
import "./sanitizer/HtmlSanitizerTest.js"
import "./main/misc/UserSatisfactionDialogTests.js"
import "./main/misc/RecipientKeyVerificationRecoveryModelTest.js"
import "./main/misc/LanguageViewModelTest.js"
import "./main/misc/ListElementListModelTest.js"
import "./main/misc/ListModelTest.js"
import "./main/misc/NewsModelTest.js"
import "./main/misc/OutOfOfficeNotificationTest.js"
import "./main/misc/ParserTest.js"
import "./main/misc/PasswordGeneratorTest.js"
import "./main/misc/PasswordModelTest.js"
import "./main/misc/PasswordUtilsTest.js"
import "./main/misc/RecipientsModelTest.js"
import "./main/misc/SchedulerTest.js"
import "./main/misc/UsageTestModelTest.js"
import "./main/misc/credentials/CredentialsProviderTest.js"
import "./main/misc/news/items/ReferralLinkNewsTest.js"
import "./main/misc/parsing/MailAddressParserTest.js"
import "./main/misc/webauthn/WebauthnClientTest.js"
import "./native/main/MailExportControllerTest.js"
import "./settings/TemplateEditorModelTest.js"
import "./settings/UserDataExportTest.js"
import "./settings/login/secondfactor/SecondFactorEditModelTest.js"
import "./settings/mailaddress/MailAddressTableModelTest.js"
import "./settings/whitelabel/CustomColorEditorViewModelTest.js"
import "./settings/keymanagement/KeyVerificationModelTest.js"
import "./settings/subscription/CreditCardViewModelTest.js"
import "./settings/subscription/PriceUtilsTest.js"
import "./settings/subscription/SignupFormTest.js"
import "./settings/subscription/CaptchaTest.js"
import "./settings/subscription/SubscriptionUtilsTest.js"
import "./ui-extra/support/FaqModelTest.js"
import "./translations/TranslationKeysTest.js"
import "./worker-search/IndexedDbContactIndexerBackendTest.js"
import "./worker-search/IndexedDbContactSearchFacadeTest.js"
import "./worker-search/OfflineStorageContactIndexerBackendTest.js"
import "./worker-search/OfflineStorageContactSearchFacadeTest.js"
import "./worker/rest/CustomUserCacheHandlerTest.js"
import "./common/utils/QueryTokenUtilsTest.js"
import "./instance-pipeline/PatchMergerTest.js"
import "./contacts/ContactModelTest.js"
import "./worker-search/OfflinestorageIndexerTest.js"
import "./common-min/parsing/ParserCombinatorTest.js"
import "./sharing/GroupSettingsModelTest.js"
import "./mail-editor/OpenLocallySavedDraftActionTest.js"
import "./main/mail/SpamClassificationHandlerTest.js"
import "./main/misc/quickactions/QuickActionsModelTest.js"
import "./date-gui/CalendarTimeGridTest"
import "./date-gui/AllDaySectionTest"
import "./mail-view/LabelsPopupViewModelTest.js"
import "./settings/NotificationSettingsViewerModelTest.js"
import "./drive/DriveTransferControllerTest.js"
import "./worker/IndexedDbLastProcessedEventBatchStorageFacadeTest.js"
import "./licc/ParserTest.js"
import "./crypto/AesTest.js"
import "./crypto/BcryptTest.js"
import "./crypto/Argon2idTest.js"
import "./crypto/SymmetricCipherUtilsTest.js"
import "./crypto/SymmetricKeyDeriverTest.js"
import "./crypto/SymmetricCipherFacadeTest.js"
import "./crypto/AesCbcFacadeTest.js"
import "./crypto/Ed25519Test.js"
import "./crypto/KeyEncryptionTest.js"
import "./crypto/MurmurHashTest.js"
import "./crypto/RandomizerTest.js"
import "./crypto/RsaTest.js"
import "./crypto/Sha1Test.js"
import "./crypto/Sha256Test.js"
import "./crypto/HkdfTest.js"
import "./crypto/TotpVerifierTest.js"
import "./crypto/X25519Test.js"
import "./crypto/KyberTest.js"
import "./crypto/HmacTest.js"
import "./crypto/Blake3Test.js"
import "./crypto/AeadFacadeTest.js"
import "./usagetests/UsageTestAll.js"
import "./utils/UtilsTest.js"
import "./utils/MapUtilsTest.js"
import "./utils/ArrayUtilsTest.js"
import "./utils/CollectionUtilsTest.js"
import "./utils/EncodingTest.js"
import "./utils/PromiseUtilTest.js"
import "./utils/SortedArrayTest.js"
import "./utils/MathUtilsTest.js"
import "./utils/LazyLoadedTest.js"
import "./utils/CsvTest.js"
import "./utils/TokenizerTest.js"
import "./app-env/TimeConstants.js"

import * as td from "testdouble"
import { Mode } from "@tutao/app-env"

export async function run({ integration, filter }: { integration?: boolean; filter?: string } = {}) {
	await setupSuite({ integration })
	const result = await o.run({ filter })

	o.printReport(result)

	return result
}

async function setupSuite({ integration }: { integration?: boolean }) {
	const { random } = await import("@tutao/crypto")
	const { WorkerImpl } = await import("../../src/worker/WorkerImpl")
	globalThis.testWorker = WorkerImpl

	if (typeof process !== "undefined") {
		if (integration) {
			console.log("\nRunning with integration tests because was run with -i\n")
			await import("./main/WorkerTest.js")
			await import("./IntegrationTest.js")
		} else {
			console.log("\nRunning without integration tests because run without -i\n")
		}
	}

	if (typeof process !== "undefined") {
		// setup the Entropy for all testcases

		await random.addEntropy([{ data: 36, entropy: 256, source: "key" }])
		await import("./worker/utils/spamClassification/SparseVectorCompressorTest.js")
		await import("./worker/utils/spamClassification/SpamMailProcessorTest.js")
		await import("./worker/utils/spamClassification/SpamClassifierTest.js")
		await import("./network/offline/OfflineStorageMigratorTest.js")
		await import("./network/offline/OfflineStorageTest.js")
		await import("./desktop/ApplicationWindowTest.js")
		await import("./desktop/DesktopContextMenuTest.js")
		await import("./desktop/DesktopCryptoFacadeTest.js")
		await import("./desktop/DesktopKeyStoreFacadeTest.js")
		await import("./desktop/notifications/DesktopNotifierTest.js")
		await import("./desktop/CommandExecutorTest.js")
		await import("./desktop/notifications/WindowsNotificationFactoryTest.js")
		await import("./desktop/ElectronUpdaterTest.js")
		await import("./desktop/PathUtilsTest.js")
		await import("./desktop/SocketeerTest.js")
		await import("./desktop/config/ConfigFileTest.js")
		await import("./desktop/config/DesktopConfigTest.js")
		await import("./desktop/DesktopUtilsTest.js")
		await import("./desktop/config/migrations/DesktopConfigMigratorTest.js")
		await import("./desktop/credentials/AppPassHandlerTest.js")
		await import("./desktop/credentials/DesktopCredentialsStorageTest.js")
		await import("./desktop/credentials/DesktopNativeCredentialsFacadeTest.js")
		await import("./desktop/credentials/KeychainEncryptionTest.js")
		await import("./desktop/db/OfflineDbFacadeTest.js")
		await import("./desktop/export/DesktopExportFacadeTest.js")
		await import("./desktop/files/DesktopFileFacadeTest.js")
		await import("./desktop/files/TempFsTest.js")
		await import("./desktop/files/TempFsTest.js")
		await import("./desktop/integration/DesktopIntegratorTest.js")
		await import("./desktop/integration/WindowsRegistryFacadeTest.js")
		await import("./desktop/integration/RegistryScriptGeneratorTest.js")
		await import("./desktop/net/ProtocolProxyTest.js")
		await import("./desktop/sse/DesktopAlarmSchedulerTest.js")
		await import("./desktop/sse/DesktopAlarmStorageTest.js")
		await import("./desktop/sse/SecretStorageTest.js")
		await import("./desktop/sse/SseClientTest.js")
		await import("./desktop/sse/TutaNotificationHandlerTest.js")
		await import("./desktop/sse/TutaSseFacadeTest.js")
		await import("./worker-search/OfflineStorageMailIndexerBackendTest.js")
		await import("./worker-search/OfflineStoragePersistenceTest.js")
		await import("./worker-search/OfflineStorageSearchFacadeTest.js")
		await import("./worker/facades/OfflineStorageAutosaveFacadeTest.js")
		await import("./worker/facades/OfflineStorageSpamClassifierStorageFacadeTest.js")
		await import("./restClient/RestClientTest.js")
	}

	// testdouble complains about certain mocking related code smells, and also prints a warning whenever you replace a property on an object.
	// it's very very noisy, so we turn it off
	td.config({
		ignoreWarnings: true,
	})
	o.before(async function () {
		// setup the Entropy for all testcases
		await random.addEntropy([{ data: 36, entropy: 256, source: "key" }])
	})

	o.afterEach(function () {
		td.reset()

		// Reset env.mode in case any tests have fiddled with it
		env.mode = Mode.Test
	})
}
