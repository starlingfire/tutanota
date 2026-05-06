import { CacheInfo, LoginFacade, LoginFailReason, LoginListener } from "./facades/LoginFacade.js"
import type { WorkerImpl } from "./WorkerImpl.js"
import type { EntityRestInterface } from "@tutao/network"
import { EntityClient, EntityRestClient, KeyAuthenticationFacade, ServiceExecutor } from "@tutao/network"
import type { UserManagementFacade } from "@tutao/worker-lazy"
import { DefaultEntityRestCache } from "./rest/DefaultEntityRestCache.js"
import type { GroupManagementFacade } from "@tutao/worker-lazy"
import type { MailFacade } from "@tutao/worker-lazy"
import type { MailAddressFacade } from "@tutao/worker-lazy"
import type { CustomerFacade } from "@tutao/worker-lazy"
import type { CounterFacade } from "@tutao/network"
import { EventBusClient } from "./EventBusClient.js"
import {
	assertWorkerOrNode,
	Const,
	getWebsocketBaseUrl,
	isAdminClient,
	isAndroidApp,
	isBrowser,
	isIOSApp,
	isOfflineStorageAvailable,
	isTest,
	ProgrammingError,
	SessionType,
} from "@tutao/app-env"
import type { BrowserData } from "@tutao/app-env"
import type { CalendarFacade } from "@tutao/worker-lazy"
import type { ShareFacade } from "@tutao/worker-lazy"
import { RestClient, restError, restSuspension as susHandler } from "@tutao/rest-client"
import type { GiftCardFacade } from "@tutao/worker-lazy"
import type { ConfigurationDatabase } from "@tutao/worker-lazy"
import { DeviceEncryptionFacade } from "./facades/DeviceEncryptionFacade.js"
import { DatabaseKeyFactory } from "./credentials/DatabaseKeyFactory.js"
import type { NativeInterface } from "@tutao/native-bridge/common"
import {
	ExportFacadeSendDispatcher,
	FileFacadeSendDispatcher,
	InterWindowEventFacadeSendDispatcher,
	NativeCryptoFacadeSendDispatcher,
	NativeFileApp,
	NativePushFacadeSendDispatcher,
	SqlCipherFacade,
	SqlCipherFacadeSendDispatcher,
} from "@tutao/native-bridge/common"
import { CryptoFacade } from "./facades/CryptoFacade.js"
import { AdminClientDummyEntityRestCache } from "./rest/AdminClientDummyEntityRestCache.js"
import { SleepDetector } from "./utils/SleepDetector.js"
import { SchedulerImpl } from "@tutao/common"
import { NoZoneDateProvider } from "@tutao/common"
import { LateInitializedCacheStorageImpl } from "./rest/CacheStorageProxy.js"
import { IServiceExecutor } from "@tutao/network"
import type { BookingFacade } from "@tutao/worker-lazy"
import type { BlobFacade } from "@tutao/worker-lazy"
import { UserFacade } from "./facades/UserFacade.js"
import { InstanceSessionKeysCache, KeyCache, OFFLINE_STORAGE_MIGRATIONS, OfflineStorageMigrator } from "@tutao/local-store"
import { CryptoWrapper, random, SYMMETRIC_CIPHER_FACADE } from "@tutao/crypto"
import { assertNotNull, delay, lazyAsync, lazyMemoized } from "@tutao/utils"
import { EntropyFacade } from "./facades/EntropyFacade.js"
import { BlobAccessTokenFacade } from "@tutao/network"
import { EventBusEventCoordinator } from "./EventBusEventCoordinator.js"
import { WorkerFacade } from "./facades/WorkerFacade.js"
import { ClientModelInfo, ServerModelInfo, sysTypeRefs, tutanotaTypeRefs, TypeModelResolver } from "@tutao/typerefs"
import { NativeArgon2idFacade } from "./facades/NativeArgon2idFacade.js"
import { DomainConfigProvider } from "@tutao/common"
import { KyberFacade, NativeKyberFacade, WASMKyberFacade } from "./facades/KyberFacade.js"
import { PQFacade } from "./facades/PQFacade.js"
import { PdfWriter } from "@tutao/pdf"
import { ContactFacade } from "@tutao/worker-lazy"
import { KeyLoaderFacade } from "./facades/KeyLoaderFacade.js"
import { KeyRotationFacade } from "./facades/KeyRotationFacade.js"
import { ApplicationTypesFacade, InstancePipeline, PatchMerger, UpdateAppTypesHashMiddleware } from "@tutao/instance-pipeline"
import { RecoverCodeFacade } from "@tutao/worker-lazy"
import { CacheManagementFacade } from "@tutao/worker-lazy"
import { MailOfflineCleaner } from "./offline/MailOfflineCleaner.js"
import { AsymmetricCryptoFacade } from "./facades/AsymmetricCryptoFacade.js"
import { KeyVerificationFacade } from "@tutao/worker-lazy"
import { PublicEncryptionKeyProvider } from "./facades/PublicEncryptionKeyProvider.js"
import { EphemeralCacheStorage } from "./rest/EphemeralCacheStorage.js"
import { LocalTimeDateProvider } from "./DateProvider.js"
import type { BulkMailLoader } from "@tutao/worker-search"
import type { MailExportFacade } from "@tutao/worker-lazy"
import { Ed25519Facade, NativeEd25519Facade, WASMEd25519Facade } from "./facades/Ed25519Facade"
import type { Indexer } from "@tutao/worker-search"
import type { SearchFacade } from "@tutao/worker-search"
import type { ContactIndexer } from "@tutao/worker-search"
import { CustomCacheHandlerMap } from "@tutao/local-store"
import { CustomUserCacheHandler } from "./rest/cacheHandler/CustomUserCacheHandler"
import { CustomCalendarEventCacheHandler } from "./rest/cacheHandler/CustomCalendarEventCacheHandler"
import { CustomMailEventCacheHandler } from "./rest/cacheHandler/CustomMailEventCacheHandler"
import { DateProvider } from "@tutao/utils"
import type { ContactSearchFacade } from "@tutao/worker-search"
import type { IndexedDbSearchFacade } from "@tutao/worker-search"
import type { OfflineStorageSearchFacade } from "@tutao/worker-search"
import { RolloutFacade } from "./facades/RolloutFacade"
import { PublicKeySignatureFacade } from "./facades/PublicKeySignatureFacade"
import { AdminKeyLoaderFacade } from "./facades/AdminKeyLoaderFacade"
import { IdentityKeyCreator } from "@tutao/worker-lazy"
import { PublicIdentityKeyProvider } from "./facades/PublicIdentityKeyProvider"
import { type IdentityKeyTrustDatabase, KeyVerificationTableDefinitions } from "@tutao/local-store"
import { AutosaveFacade } from "@tutao/worker-lazy"
import type { SpamClassifier } from "@tutao/spam-classifier"
import { SpamClassifierStorageFacade } from "@tutao/worker-lazy"
import { PublicEncryptionKeyCache } from "@tutao/local-store"
import type { DriveFacade } from "@tutao/worker-lazy"
import {
	IndexedDbLastProcessedEventBatchStorageFacade,
	LastProcessedEventBatchStorageFacade,
	NoOpLastProcessedEventBatchStorageFacade,
	OfflineStorageLastProcessedEventBatchStorageFacade,
} from "./LastProcessedEventBatchStorageFacade"
import { OfflineStorage } from "@tutao/local-store"
import { AesApp, createRsaImplementation, RsaImplementation } from "@tutao/native-bridge/worker"
import { CacheStorage } from "@tutao/local-store"
import { Credentials } from "@tutao/network"
import { Argon2idFacade, WASMArgon2idFacade } from "./facades/WasmArgon2idFacade"

assertWorkerOrNode()

export type WorkerLocatorType = {
	// network & encryption
	restClient: RestClient
	serviceExecutor: IServiceExecutor
	cryptoWrapper: CryptoWrapper
	keyAuthenticationFacade: KeyAuthenticationFacade
	asymmetricCrypto: AsymmetricCryptoFacade
	crypto: CryptoFacade
	instancePipeline: InstancePipeline
	patchMerger: PatchMerger
	applicationTypesFacade: ApplicationTypesFacade
	cacheStorage: CacheStorage
	cache: EntityRestInterface
	cachingEntityClient: EntityClient
	eventBusClient: EventBusClient
	rsa: RsaImplementation
	kyberFacade: KyberFacade
	pqFacade: PQFacade
	entropyFacade: EntropyFacade
	blobAccessToken: BlobAccessTokenFacade
	keyCache: KeyCache
	keyLoader: KeyLoaderFacade
	adminKeyLoader: AdminKeyLoaderFacade
	publicEncryptionKeyProvider: PublicEncryptionKeyProvider
	publicIdentityKeyProvider: PublicIdentityKeyProvider
	identityKeyTrustDatabase: IdentityKeyTrustDatabase
	keyRotation: KeyRotationFacade
	ed25519Facade: Ed25519Facade
	publicKeySignatureFacade: PublicKeySignatureFacade
	rolloutFacade: RolloutFacade

	// login
	user: UserFacade
	login: LoginFacade

	// domains
	blob: lazyAsync<BlobFacade>
	mail: lazyAsync<MailFacade>
	calendar: lazyAsync<CalendarFacade>
	counters: lazyAsync<CounterFacade>
	Const: Record<string, any>

	// search & indexing
	indexer: lazyAsync<Indexer>
	search: lazyAsync<SearchFacade>
	contactSearch: lazyAsync<ContactSearchFacade>

	// management facades
	groupManagement: lazyAsync<GroupManagementFacade>
	identityKeyCreator: lazyAsync<IdentityKeyCreator>
	userManagement: lazyAsync<UserManagementFacade>
	recoverCode: lazyAsync<RecoverCodeFacade>
	customer: lazyAsync<CustomerFacade>
	giftCards: lazyAsync<GiftCardFacade>
	mailAddress: lazyAsync<MailAddressFacade>
	booking: lazyAsync<BookingFacade>
	share: lazyAsync<ShareFacade>
	cacheManagement: lazyAsync<CacheManagementFacade>
	keyVerification: lazyAsync<KeyVerificationFacade>

	// misc & native
	configFacade: lazyAsync<ConfigurationDatabase>
	deviceEncryptionFacade: DeviceEncryptionFacade
	native: NativeInterface
	workerFacade: WorkerFacade
	sqlCipherFacade: SqlCipherFacade
	pdfWriter: lazyAsync<PdfWriter>
	bulkMailLoader: lazyAsync<BulkMailLoader>
	mailExportFacade: lazyAsync<MailExportFacade>
	autosaveFacade: lazyAsync<AutosaveFacade>

	// used to cache between resets
	_worker: WorkerImpl
	_browserData: BrowserData

	//contact
	contactFacade: lazyAsync<ContactFacade>

	//spam classification
	spamClassifier: lazyAsync<SpamClassifier>
	spamClassifierStorageFacade: lazyAsync<SpamClassifierStorageFacade>

	// drive
	driveFacade: lazyAsync<DriveFacade>

	lastProcessedEventBatchStorageFacade: lazyAsync<LastProcessedEventBatchStorageFacade>
}
export const locator: WorkerLocatorType = {} as any

export async function initLocator(worker: WorkerImpl, browserData: BrowserData) {
	const { IdentityKeyTrustDatabase } = await import("@tutao/local-store")

	locator._worker = worker
	locator._browserData = browserData
	locator.keyCache = new KeyCache()
	locator.cryptoWrapper = new CryptoWrapper()
	locator.user = new UserFacade(locator.keyCache, locator.cryptoWrapper)
	locator.workerFacade = new WorkerFacade()
	const dateProvider = new NoZoneDateProvider()

	const mainInterface = worker.getMainInterface()

	const suspensionHandler = new susHandler.SuspensionHandler(self, () =>
		mainInterface.infoMessageHandler.onInfoMessage({
			translationKey: "clientSuspensionWait_label",
			args: {},
		}),
	)
	const fileFacadeSendDispatcher = new FileFacadeSendDispatcher(worker)
	const fileApp = new NativeFileApp(fileFacadeSendDispatcher, new ExportFacadeSendDispatcher(worker))

	locator.rsa = await createRsaImplementation(worker)
	const domainConfig = new DomainConfigProvider().getCurrentDomainConfig()

	const clientModelInfo = ClientModelInfo.getInstance()
	const serverModelInfo = ServerModelInfo.getPossiblyUninitializedInstance(clientModelInfo, (expectedHash: string | null) =>
		locator.applicationTypesFacade.getServerApplicationTypesJson(expectedHash),
	)
	locator.restClient = new RestClient(suspensionHandler, domainConfig, String(browserData.clientPlatform)).addMiddleware(
		new UpdateAppTypesHashMiddleware(serverModelInfo),
	)
	const typeModelResolver = new TypeModelResolver(clientModelInfo, serverModelInfo)
	locator.instancePipeline = new InstancePipeline(
		typeModelResolver.resolveClientTypeReference.bind(typeModelResolver),
		typeModelResolver.resolveServerTypeReference.bind(typeModelResolver),
		() => locator.keyLoader,
		SYMMETRIC_CIPHER_FACADE,
	)
	locator.serviceExecutor = new ServiceExecutor(locator.restClient, locator.user, locator.instancePipeline, () => locator.crypto, typeModelResolver)
	locator.applicationTypesFacade = new ApplicationTypesFacade(locator.restClient, fileFacadeSendDispatcher, serverModelInfo)
	locator.entropyFacade = new EntropyFacade(locator.user, locator.serviceExecutor, random, () => locator.keyLoader)
	locator.blobAccessToken = new BlobAccessTokenFacade(locator.serviceExecutor, locator.user, dateProvider, typeModelResolver)

	const lazyCrypto = () => locator.crypto
	const entityRestClient = new EntityRestClient(
		locator.user,
		locator.restClient,
		lazyCrypto,
		locator.instancePipeline,
		locator.blobAccessToken,
		typeModelResolver,
		lazyCrypto,
	)
	locator.native = worker

	locator.booking = lazyMemoized(async () => {
		const { BookingFacade } = await import("@tutao/worker-lazy")
		return new BookingFacade(locator.serviceExecutor)
	})

	const db = lazyMemoized(async () => {
		const { newSearchIndexDB } = await import("@tutao/worker-search")
		const { EncryptedDbWrapper } = await import("@tutao/worker-search")
		return new EncryptedDbWrapper(newSearchIndexDB())
	})

	const indexerCore = lazyMemoized(async () => {
		if (isOfflineStorageAvailable()) {
			throw new ProgrammingError("getting indexerCore when we should be using SQLite (local-store storage)")
		}
		const { IndexerCore } = await import("@tutao/worker-search")
		return new IndexerCore(await db(), browserData)
	})

	const mailIndexer = lazyMemoized(async () => {
		const { IndexedDbMailIndexerBackend } = await import("@tutao/worker-search")
		const { OfflineStorageMailIndexerBackend } = await import("@tutao/worker-search")
		const { MailIndexer } = await import("@tutao/worker-search")
		const bulkLoaderFactory = await prepareBulkLoaderFactory()
		const dateProvider = new LocalTimeDateProvider()
		const mailFacade = await locator.mail()
		if (isOfflineStorageAvailable()) {
			const persistence = await offlineStorageIndexerPersistence()
			return new MailIndexer(
				mainInterface.infoMessageHandler,
				bulkLoaderFactory,
				locator.cachingEntityClient,
				dateProvider,
				mailFacade,
				() => new OfflineStorageMailIndexerBackend(persistence),
			)
		} else {
			const core = await indexerCore()
			return new MailIndexer(
				mainInterface.infoMessageHandler,
				locator.bulkMailLoader,
				locator.cachingEntityClient,
				dateProvider,
				mailFacade,
				(userId) => new IndexedDbMailIndexerBackend(core, userId, typeModelResolver),
			)
		}
	})

	const contactSuggestionFacade = lazyMemoized(async () => {
		const { SuggestionFacade } = await import("@tutao/worker-search")
		return new SuggestionFacade(tutanotaTypeRefs.ContactTypeRef, await db(), typeModelResolver)
	})

	const contactIndexer = lazyMemoized(async (): Promise<ContactIndexer> => {
		const { OfflineStorageContactIndexerBackend } = await import("@tutao/worker-search")
		const { IndexedDbContactIndexerBackend } = await import("@tutao/worker-search")
		const { ContactIndexer } = await import("@tutao/worker-search")

		if (isOfflineStorageAvailable()) {
			const persistence = await offlineStorageIndexerPersistence()
			const backend = new OfflineStorageContactIndexerBackend(locator.cachingEntityClient, persistence)
			return new ContactIndexer(locator.cachingEntityClient, locator.user, backend)
		} else {
			const core = await indexerCore()
			const backend = new IndexedDbContactIndexerBackend(core, locator.cachingEntityClient, await contactSuggestionFacade(), typeModelResolver)
			return new ContactIndexer(locator.cachingEntityClient, locator.user, backend)
		}
	})

	const offlineStorageIndexerPersistence = lazyMemoized(async () => {
		const { OfflineStoragePersistence } = await import("@tutao/worker-search")
		return new OfflineStoragePersistence(locator.sqlCipherFacade)
	})

	let offlineStorageProvider
	if (isOfflineStorageAvailable()) {
		locator.sqlCipherFacade = new SqlCipherFacadeSendDispatcher(locator.native)
		offlineStorageProvider = async () => {
			const { SearchTableDefinitions } = await import("@tutao/worker-search")
			const { AutosaveDraftsTableDefinitions } = await import("@tutao/worker-lazy")
			const { SpamClassificationTableDefinitions } = await import("@tutao/worker-lazy")

			const customCacheHandler = new CustomCacheHandlerMap(
				{
					ref: tutanotaTypeRefs.CalendarEventTypeRef,
					handler: new CustomCalendarEventCacheHandler(entityRestClient, typeModelResolver),
				},
				{
					ref: tutanotaTypeRefs.MailTypeRef,
					handler: new CustomMailEventCacheHandler(mailIndexer),
				},
				{
					ref: sysTypeRefs.UserTypeRef,
					handler: new CustomUserCacheHandler(locator.cacheStorage, await locator.spamClassifierStorageFacade()),
				},
			)
			return new OfflineStorage(
				locator.sqlCipherFacade,
				new InterWindowEventFacadeSendDispatcher(worker),
				dateProvider,
				new OfflineStorageMigrator(OFFLINE_STORAGE_MIGRATIONS, locator.applicationTypesFacade),
				new MailOfflineCleaner(),
				locator.instancePipeline.modelMapper,
				typeModelResolver,
				customCacheHandler,
				Object.assign({}, KeyVerificationTableDefinitions, SearchTableDefinitions, AutosaveDraftsTableDefinitions, SpamClassificationTableDefinitions),
			)
		}
	} else {
		offlineStorageProvider = async () => null
	}
	const ephemeralStorageProvider = async () => {
		const customCacheHandler = new CustomCacheHandlerMap({
			ref: sysTypeRefs.UserTypeRef,
			handler: new CustomUserCacheHandler(locator.cacheStorage, await locator.spamClassifierStorageFacade()),
		})
		return new EphemeralCacheStorage(locator.instancePipeline.modelMapper, typeModelResolver, customCacheHandler)
	}

	const maybeUninitializedStorage = new LateInitializedCacheStorageImpl(
		(error: Error) => worker.sendError(error),
		ephemeralStorageProvider,
		offlineStorageProvider,
	)

	locator.cacheStorage = maybeUninitializedStorage

	locator.pdfWriter = async () => {
		const { PdfWriter } = await import("@tutao/pdf")
		return new PdfWriter(new TextEncoder(), undefined)
	}
	locator.patchMerger = new PatchMerger(locator.cacheStorage, locator.instancePipeline, typeModelResolver, () => locator.crypto, SYMMETRIC_CIPHER_FACADE)

	locator.lastProcessedEventBatchStorageFacade = lazyMemoized(async () => {
		if (isOfflineStorageAvailable()) {
			return new OfflineStorageLastProcessedEventBatchStorageFacade(locator.sqlCipherFacade)
		} else if (isBrowser()) {
			return new IndexedDbLastProcessedEventBatchStorageFacade(indexerCore, ephemeralStorageProvider, mailIndexer)
		} else {
			return new NoOpLastProcessedEventBatchStorageFacade()
		}
	})

	// We don't want to cache within the admin client
	let cache: DefaultEntityRestCache | null = null
	if (!isAdminClient()) {
		cache = new DefaultEntityRestCache(
			entityRestClient,
			maybeUninitializedStorage,
			typeModelResolver,
			locator.patchMerger,
			locator.lastProcessedEventBatchStorageFacade,
		)
	}
	locator.cache = cache ?? entityRestClient

	locator.cachingEntityClient = new EntityClient(locator.cache, typeModelResolver)
	const nonCachingEntityClient = new EntityClient(entityRestClient, typeModelResolver)
	locator.cacheManagement = lazyMemoized(async () => {
		const { CacheManagementFacade } = await import("@tutao/worker-lazy")
		return new CacheManagementFacade(locator.user, locator.cachingEntityClient, assertNotNull(cache))
	})

	/** Slightly annoying two-stage init: first import bulk loader, then we can have a factory for it. */
	const prepareBulkLoaderFactory = async () => {
		const { BulkMailLoader } = await import("@tutao/worker-search")
		const mailFacade = await locator.mail()
		return async () => {
			// On platforms with local-store cache we just use cache as we are not bounded by memory.
			if (isOfflineStorageAvailable()) {
				return new BulkMailLoader(locator.cachingEntityClient, locator.cachingEntityClient, mailFacade)
			} else {
				// On platforms without local-store cache we use new ephemeral cache storage for mails only and uncached storage for the rest
				// We create empty CustomCacheHandlerMap because this cache is separate anyway and user updates don't matter.
				return new BulkMailLoader(
					new EntityClient(
						new DefaultEntityRestCache(
							entityRestClient,
							await ephemeralStorageProvider(),
							typeModelResolver,
							locator.patchMerger,
							locator.lastProcessedEventBatchStorageFacade,
						),
						typeModelResolver,
					),
					new EntityClient(entityRestClient, typeModelResolver),
					mailFacade,
				)
			}
		}
	}
	locator.bulkMailLoader = async () => {
		const factory = await prepareBulkLoaderFactory()
		return factory()
	}

	const serverDateProvider: DateProvider = {
		now(): number {
			return locator.restClient.getServerTimestampMs()
		},
		timeZone(): string {
			throw new ProgrammingError("Not supported")
		},
	}

	locator.indexer = lazyMemoized(async () => {
		const contact = await contactIndexer()

		if (isOfflineStorageAvailable()) {
			const { OfflineStorageIndexer } = await import("@tutao/worker-search")
			const persistence = await offlineStorageIndexerPersistence()
			return new OfflineStorageIndexer(locator.user, persistence, await mailIndexer(), mainInterface.infoMessageHandler, contact)
		} else {
			const { IndexedDbIndexer } = await import("@tutao/worker-search")
			const core = await indexerCore()
			return new IndexedDbIndexer(
				serverDateProvider,
				await db(),
				core,
				mainInterface.infoMessageHandler,
				locator.cachingEntityClient,
				await mailIndexer(),
				contact,
				typeModelResolver,
				locator.keyLoader,
			)
		}
	})

	if (isIOSApp() || isAndroidApp()) {
		locator.kyberFacade = new NativeKyberFacade(new NativeCryptoFacadeSendDispatcher(worker))
		locator.ed25519Facade = new NativeEd25519Facade(new NativeCryptoFacadeSendDispatcher(worker))
	} else {
		locator.kyberFacade = new WASMKyberFacade()
		locator.ed25519Facade = new WASMEd25519Facade()
	}

	locator.pqFacade = new PQFacade(locator.kyberFacade)

	locator.publicKeySignatureFacade = new PublicKeySignatureFacade(locator.ed25519Facade, locator.cryptoWrapper)

	locator.keyAuthenticationFacade = new KeyAuthenticationFacade(locator.cryptoWrapper)
	locator.keyLoader = new KeyLoaderFacade(locator.keyCache, locator.user, locator.cachingEntityClient, locator.cacheManagement, locator.cryptoWrapper)

	locator.identityKeyTrustDatabase = new IdentityKeyTrustDatabase(locator.sqlCipherFacade, () => locator.login)
	locator.publicIdentityKeyProvider = new PublicIdentityKeyProvider(
		locator.serviceExecutor,
		locator.cachingEntityClient,
		locator.keyAuthenticationFacade,
		locator.keyLoader,
		locator.identityKeyTrustDatabase,
	)
	locator.keyVerification = lazyMemoized(async () => {
		const { KeyVerificationFacade } = await import("@tutao/worker-lazy")
		return new KeyVerificationFacade(locator.publicKeySignatureFacade, locator.publicIdentityKeyProvider, locator.identityKeyTrustDatabase)
	})

	const publicEncryptionKeyCache = new PublicEncryptionKeyCache() // should not expose this
	locator.publicEncryptionKeyProvider = new PublicEncryptionKeyProvider(locator.serviceExecutor, locator.keyVerification, publicEncryptionKeyCache)
	const adminKeyLoaderProvider = () => locator.adminKeyLoader

	locator.asymmetricCrypto = new AsymmetricCryptoFacade(
		locator.rsa,
		locator.pqFacade,
		locator.keyLoader,
		locator.cryptoWrapper,
		locator.serviceExecutor,
		locator.publicEncryptionKeyProvider,
		adminKeyLoaderProvider,
	)

	locator.adminKeyLoader = new AdminKeyLoaderFacade(
		locator.user,
		locator.cachingEntityClient,
		locator.keyLoader,
		locator.cacheManagement,
		locator.asymmetricCrypto,
		locator.cryptoWrapper,
		locator.keyAuthenticationFacade,
	)

	locator.crypto = new CryptoFacade(
		locator.user,
		locator.cachingEntityClient,
		locator.restClient,
		locator.serviceExecutor,
		locator.instancePipeline,
		locator.cacheManagement,
		locator.keyLoader,
		locator.asymmetricCrypto,
		locator.publicEncryptionKeyProvider,
		new InstanceSessionKeysCache(),
		locator.cryptoWrapper,
		lazyMemoized(() => locator.keyRotation),
		typeModelResolver,
		async (error: Error) => {
			await worker.sendError(error)
		},
	)

	locator.recoverCode = lazyMemoized(async () => {
		const { RecoverCodeFacade } = await import("@tutao/worker-lazy")
		return new RecoverCodeFacade(locator.user, locator.cachingEntityClient, locator.login, locator.keyLoader)
	})
	locator.share = lazyMemoized(async () => {
		const { ShareFacade } = await import("@tutao/worker-lazy")
		return new ShareFacade(locator.user, locator.crypto, locator.serviceExecutor, locator.cachingEntityClient, locator.keyLoader)
	})
	locator.counters = lazyMemoized(async () => {
		const { CounterFacade } = await import("@tutao/network")
		return new CounterFacade(locator.serviceExecutor)
	})

	locator.identityKeyCreator = lazyMemoized(async () => {
		const { IdentityKeyCreator } = await import("@tutao/worker-lazy")
		return new IdentityKeyCreator(
			locator.user,
			locator.cachingEntityClient,
			locator.serviceExecutor,
			locator.keyLoader,
			locator.adminKeyLoader,
			await locator.cacheManagement(),
			locator.asymmetricCrypto,
			locator.cryptoWrapper,
			locator.keyAuthenticationFacade,
			locator.ed25519Facade,
			locator.publicKeySignatureFacade,
		)
	})

	locator.groupManagement = lazyMemoized(async () => {
		const { GroupManagementFacade } = await import("@tutao/worker-lazy")
		return new GroupManagementFacade(
			locator.user,
			await locator.counters(),
			locator.cachingEntityClient,
			locator.serviceExecutor,
			locator.pqFacade,
			locator.keyLoader,
			locator.adminKeyLoader,
			await locator.cacheManagement(),
			locator.cryptoWrapper,
			await locator.identityKeyCreator(),
		)
	})
	locator.keyRotation = new KeyRotationFacade(
		locator.cachingEntityClient,
		locator.keyLoader,
		locator.pqFacade,
		locator.serviceExecutor,
		locator.cryptoWrapper,
		locator.recoverCode,
		locator.user,
		locator.crypto,
		locator.share,
		locator.groupManagement,
		locator.asymmetricCrypto,
		locator.keyAuthenticationFacade,
		locator.publicEncryptionKeyProvider,
		locator.publicKeySignatureFacade,
		locator.adminKeyLoader,
	)
	locator.rolloutFacade = new RolloutFacade(locator.serviceExecutor, async (error: Error) => {
		await worker.sendError(error)
	})

	const loginListener: LoginListener = {
		async onPartialLoginSuccess(sessionType: SessionType, _cacheInfo: CacheInfo, _credentials: Credentials): Promise<void> {
			if (!isTest() && sessionType !== SessionType.Temporary && !isAdminClient()) {
				const indexer = await locator.indexer()
				await indexer.partialLoginInit()
			}
		},
		async onFullLoginSuccess(sessionType: SessionType, cacheInfo: CacheInfo, credentials: Credentials): Promise<void> {
			if (!isTest() && sessionType !== SessionType.Temporary && !isAdminClient()) {
				// index new items in background
				console.log("initIndexer and SpamClassifier after log in")
				await fullLoginIndexerInit(worker)
			}

			return mainInterface.loginListener.onFullLoginSuccess(sessionType, cacheInfo, credentials)
		},

		onLoginFailure(reason: LoginFailReason): Promise<void> {
			return mainInterface.loginListener.onLoginFailure(reason)
		},

		onSecondFactorChallenge(sessionId: IdTuple, challenges: ReadonlyArray<sysTypeRefs.Challenge>, mailAddress: string | null): Promise<void> {
			return mainInterface.loginListener.onSecondFactorChallenge(sessionId, challenges, mailAddress)
		},
	}

	let argon2idFacade: Argon2idFacade
	if (!isBrowser()) {
		argon2idFacade = new NativeArgon2idFacade(new NativeCryptoFacadeSendDispatcher(worker))
	} else {
		argon2idFacade = new WASMArgon2idFacade()
	}

	locator.deviceEncryptionFacade = new DeviceEncryptionFacade()

	locator.login = new LoginFacade(
		locator.restClient,
		/**
		 * we don't want to try to use the cache in the login facade, because it may not be available (when no user is logged in)
		 */
		new EntityClient(locator.cache, typeModelResolver),
		loginListener,
		locator.instancePipeline,
		locator.crypto,
		locator.keyRotation,
		maybeUninitializedStorage,
		locator.serviceExecutor,
		locator.user,
		locator.blobAccessToken,
		locator.entropyFacade,
		new DatabaseKeyFactory(locator.deviceEncryptionFacade),
		argon2idFacade,
		nonCachingEntityClient,
		async (error: Error) => {
			await worker.sendError(error)
		},
		locator.cacheManagement,
		typeModelResolver,
		locator.rolloutFacade,
		locator.applicationTypesFacade,
	)

	locator.search = lazyMemoized(async () => {
		if (isOfflineStorageAvailable()) {
			const { OfflineStorageSearchFacade } = await import("@tutao/worker-search")
			return new OfflineStorageSearchFacade(locator.sqlCipherFacade, await mailIndexer(), await contactIndexer())
		} else {
			const { IndexedDbSearchFacade } = await import("@tutao/worker-search")
			return new IndexedDbSearchFacade(
				locator.user,
				await db(),
				await mailIndexer(),
				await contactSuggestionFacade(),
				browserData,
				locator.cachingEntityClient,
				typeModelResolver,
			)
		}
	})

	locator.contactSearch = lazyMemoized(async () => {
		const search = await locator.search()
		if (isOfflineStorageAvailable()) {
			const { OfflineStorageContactSearchFacade } = await import("@tutao/worker-search")
			return new OfflineStorageContactSearchFacade(search as OfflineStorageSearchFacade)
		} else {
			const { IndexedDbContactSearchFacade } = await import("@tutao/worker-search")
			return new IndexedDbContactSearchFacade(search as IndexedDbSearchFacade, typeModelResolver)
		}
	})

	locator.userManagement = lazyMemoized(async () => {
		const { UserManagementFacade } = await import("@tutao/worker-lazy")
		return new UserManagementFacade(
			locator.user,
			await locator.groupManagement(),
			await locator.counters(),
			locator.serviceExecutor,
			mainInterface.operationProgressTracker,
			locator.login,
			locator.pqFacade,
			locator.keyLoader,
			await locator.recoverCode(),
			locator.adminKeyLoader,
			await locator.identityKeyCreator(),
		)
	})
	locator.customer = lazyMemoized(async () => {
		const { CustomerFacade } = await import("@tutao/worker-lazy")
		return new CustomerFacade(
			locator.user,
			await locator.groupManagement(),
			await locator.userManagement(),
			await locator.counters(),
			locator.rsa,
			locator.cachingEntityClient,
			locator.serviceExecutor,
			await locator.booking(),
			locator.crypto,
			mainInterface.operationProgressTracker,
			locator.pdfWriter,
			locator.pqFacade,
			locator.keyLoader,
			await locator.recoverCode(),
			locator.asymmetricCrypto,
			locator.publicEncryptionKeyProvider,
			locator.cryptoWrapper,
		)
	})
	const aesApp = new AesApp(new NativeCryptoFacadeSendDispatcher(worker), random)
	locator.blob = lazyMemoized(async () => {
		const { BlobFacade } = await import("@tutao/worker-lazy")
		return new BlobFacade(
			locator.restClient,
			suspensionHandler,
			fileApp,
			aesApp,
			locator.instancePipeline,
			locator.crypto,
			locator.blobAccessToken,
			mainInterface.uploadProgressListener,
		)
	})
	locator.mail = lazyMemoized(async () => {
		const { MailFacade } = await import("@tutao/worker-lazy")

		return new MailFacade(
			locator.user,
			locator.cachingEntityClient,
			locator.crypto,
			locator.cryptoWrapper,
			locator.serviceExecutor,
			await locator.blob(),
			fileApp,
			locator.login,
			locator.keyLoader,
			locator.publicEncryptionKeyProvider,
		)
	})

	locator.spamClassifier = lazyMemoized(async () => {
		const { SpamClassifierDataDealer } = await import("@tutao/spam-classifier")
		const { SpamClassifier } = await import("@tutao/spam-classifier")
		const spamClassificationDataDealer = new SpamClassifierDataDealer(locator.cachingEntityClient, locator.bulkMailLoader, locator.mail)
		return new SpamClassifier(await locator.spamClassifierStorageFacade(), spamClassificationDataDealer)
	})

	const nativePushFacade = new NativePushFacadeSendDispatcher(worker)
	locator.calendar = lazyMemoized(async () => {
		const { CalendarFacade } = await import("@tutao/worker-lazy")
		return new CalendarFacade(
			locator.user,
			await locator.groupManagement(),
			assertNotNull(cache),
			nonCachingEntityClient, // without cache
			nativePushFacade,
			mainInterface.operationProgressTracker,
			locator.serviceExecutor,
			locator.crypto,
			mainInterface.infoMessageHandler,
			locator.instancePipeline,
			locator.cachingEntityClient,
		)
	})

	locator.mailAddress = lazyMemoized(async () => {
		const { MailAddressFacade } = await import("@tutao/worker-lazy")
		return new MailAddressFacade(
			locator.user,
			locator.adminKeyLoader,
			locator.serviceExecutor,
			nonCachingEntityClient, // without cache
			dateProvider,
		)
	})
	const scheduler = new SchedulerImpl(dateProvider, self, self)

	locator.configFacade = lazyMemoized(async () => {
		const { ConfigurationDatabase } = await import("@tutao/worker-lazy")
		return new ConfigurationDatabase(locator.keyLoader, locator.user)
	})

	if (isOfflineStorageAvailable()) {
		locator.autosaveFacade = lazyMemoized(async () => {
			const { OfflineStorageAutosaveFacade } = await import("@tutao/worker-lazy")
			return new OfflineStorageAutosaveFacade(locator.sqlCipherFacade)
		})
	} else {
		locator.autosaveFacade = locator.configFacade
	}

	if (isOfflineStorageAvailable()) {
		locator.spamClassifierStorageFacade = lazyMemoized(async () => {
			const { OfflineStorageSpamClassifierStorageFacade } = await import("@tutao/worker-lazy")
			return new OfflineStorageSpamClassifierStorageFacade(locator.sqlCipherFacade)
		})
	} else {
		locator.spamClassifierStorageFacade = locator.configFacade
	}

	const eventBusCoordinator = new EventBusEventCoordinator(
		locator.mail,
		locator.user,
		locator.cachingEntityClient,
		mainInterface.eventController,
		locator.configFacade,
		locator.keyRotation,
		locator.cacheManagement,
		async (error: Error) => {
			await worker.sendError(error)
		},
		async (events, batchId, groupId) => {
			const indexer = await locator.indexer()
			await indexer.processEntityEvents(events, batchId, groupId)
		},
		locator.rolloutFacade,
		locator.groupManagement,
		locator.identityKeyCreator,
		mainInterface.syncTracker,
	)
	locator.eventBusClient = new EventBusClient(
		mainInterface.wsConnectivityListener,
		eventBusCoordinator,
		cache ?? new AdminClientDummyEntityRestCache(),
		locator.user,
		locator.instancePipeline,
		(path) => new WebSocket(getWebsocketBaseUrl(domainConfig) + path),
		new SleepDetector(scheduler, dateProvider),
		typeModelResolver,
		locator.crypto,
		locator.lastProcessedEventBatchStorageFacade,
		serverDateProvider,
		mainInterface.progressTracker,
	)
	locator.login.init(locator.eventBusClient)
	locator.Const = Const
	locator.giftCards = lazyMemoized(async () => {
		const { GiftCardFacade } = await import("@tutao/worker-lazy")
		return new GiftCardFacade(locator.user, await locator.customer(), locator.serviceExecutor, locator.crypto, locator.keyLoader)
	})
	locator.contactFacade = lazyMemoized(async () => {
		const { ContactFacade } = await import("@tutao/worker-lazy")
		return new ContactFacade(new EntityClient(locator.cache, typeModelResolver))
	})
	locator.mailExportFacade = lazyMemoized(async () => {
		const { MailExportFacade } = await import("@tutao/worker-lazy")
		const { MailExportTokenFacade } = await import("@tutao/worker-lazy")
		const mailExportTokenFacade = new MailExportTokenFacade(locator.serviceExecutor)
		return new MailExportFacade(mailExportTokenFacade, await locator.bulkMailLoader(), await locator.blob(), locator.crypto, locator.blobAccessToken)
	})
	locator.driveFacade = lazyMemoized(async () => {
		const { DriveFacade } = await import("@tutao/worker-lazy")
		return new DriveFacade(
			locator.keyLoader,
			await locator.blob(),
			locator.user,
			locator.cachingEntityClient,
			locator.serviceExecutor,
			locator.crypto,
			locator.cryptoWrapper,
		)
	})
}

const RETRY_TIMEOUT_AFTER_INIT_INDEXER_ERROR_MS = 30000

async function fullLoginIndexerInit(worker: WorkerImpl): Promise<void> {
	const indexer = await locator.indexer()
	try {
		await indexer.fullLoginInit({
			user: assertNotNull(locator.user.getUser()),
		})
	} catch (e) {
		if (e instanceof restError.TooManyRequestsError) {
			console.log("Retry init indexer in 30 seconds after ServiceUnavailableError")
			await delay(RETRY_TIMEOUT_AFTER_INIT_INDEXER_ERROR_MS)
			console.log("_initIndexer after ServiceUnavailableError")
			return fullLoginIndexerInit(worker)
		} else if (e instanceof restError.ConnectionError) {
			console.log("Retry init indexer in 30 seconds after ConnectionError")
			await delay(RETRY_TIMEOUT_AFTER_INIT_INDEXER_ERROR_MS)
			console.log("_initIndexer after ConnectionError")
			return fullLoginIndexerInit(worker)
		} else {
			console.log("send indexer error to main thread", e)
			// not awaiting
			// noinspection ES6MissingAwait
			worker.sendError(e)
			return
		}
	}
}

export async function resetLocator(): Promise<void> {
	await locator.login.resetSession()
	await initLocator(locator._worker, locator._browserData)
}

if (typeof self !== "undefined") {
	;(self as unknown as WorkerGlobalScope).locator = locator // export in worker scope
}

/*
 * @returns true if webassembly is supported
 */
export function isWebAssemblySupported() {
	return typeof WebAssembly === "object" && typeof WebAssembly.instantiate === "function"
}
