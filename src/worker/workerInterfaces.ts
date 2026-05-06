import { EventBusClient } from "./EventBusClient.js"
import { LoginFacade, LoginListener } from "./facades/LoginFacade.js"
import type { WebsocketConnectivityListener } from "@tutao/main"
import type { ExposedProgressTracker } from "@tutao/main"
import type { ExposedEventController } from "@tutao/main"
import type { ExposedOperationProgressTracker } from "@tutao/main"
import type { InfoMessageHandler } from "@tutao/main"
import { CustomerFacade } from "@tutao/worker-lazy"
import { GiftCardFacade } from "@tutao/worker-lazy"
import { GroupManagementFacade } from "@tutao/worker-lazy"
import { ConfigurationDatabase } from "@tutao/worker-lazy"
import { CalendarFacade } from "@tutao/worker-lazy"
import { MailFacade } from "@tutao/worker-lazy"
import { ShareFacade } from "@tutao/worker-lazy"
import { CacheManagementFacade } from "@tutao/worker-lazy"
import { CounterFacade } from "@tutao/network"
import { BookingFacade } from "@tutao/worker-lazy"
import { MailAddressFacade } from "@tutao/worker-lazy"
import { BlobAccessTokenFacade } from "@tutao/network"
import { BlobFacade } from "@tutao/worker-lazy"
import { UserManagementFacade } from "@tutao/worker-lazy"
import { RecoverCodeFacade } from "@tutao/worker-lazy"
import { EntityRestInterface } from "@tutao/network"
import { IServiceExecutor } from "@tutao/network"
import { CryptoFacade } from "./facades/CryptoFacade.js"
import { SqlCipherFacade } from "@tutao/native-bridge/common"
import { EntropyFacade } from "./facades/EntropyFacade.js"
import { WorkerFacade } from "./facades/WorkerFacade.js"
import { ContactFacade } from "@tutao/worker-lazy"
import type { SyncTracker } from "@tutao/main"
import { KeyVerificationFacade } from "@tutao/worker-lazy"
import { ApplicationTypesFacade } from "@tutao/instance-pipeline"
import { PublicEncryptionKeyProvider } from "./facades/PublicEncryptionKeyProvider"
import { IdentityKeyCreator } from "@tutao/worker-lazy"
import { PublicIdentityKeyProvider } from "./facades/PublicIdentityKeyProvider"
import { DriveFacade } from "@tutao/worker-lazy"
import type { TransferProgressDispatcher } from "@tutao/main"
import { ExposedCacheStorage } from "@tutao/local-store"
import { assertMainOrNode } from "@tutao/app-env"

assertMainOrNode()

export interface WorkerRandomizer {
	generateRandomNumber(numBytes: number): Promise<number>
}

export interface ExposedEventBus {
	tryReconnect: EventBusClient["tryReconnect"]
	close: EventBusClient["close"]
}

/** Interface for the "main"/webpage context of the app, interface for the worker client. */
export interface MainInterface {
	readonly loginListener: LoginListener
	readonly wsConnectivityListener: WebsocketConnectivityListener
	readonly progressTracker: ExposedProgressTracker
	readonly eventController: ExposedEventController
	readonly operationProgressTracker: ExposedOperationProgressTracker
	readonly infoMessageHandler: InfoMessageHandler
	readonly syncTracker: SyncTracker
	readonly uploadProgressListener: TransferProgressDispatcher
}

/** Interface of the facades exposed by the worker, basically interface for the worker itself */
export interface CommonWorkerInterface {
	readonly loginFacade: LoginFacade
	readonly customerFacade: CustomerFacade
	readonly giftCardFacade: GiftCardFacade
	readonly groupManagementFacade: GroupManagementFacade
	readonly configFacade: ConfigurationDatabase
	readonly calendarFacade: CalendarFacade
	readonly mailFacade: MailFacade
	readonly shareFacade: ShareFacade
	readonly cacheManagementFacade: CacheManagementFacade
	readonly counterFacade: CounterFacade
	readonly bookingFacade: BookingFacade
	readonly mailAddressFacade: MailAddressFacade
	readonly keyVerificationFacade: KeyVerificationFacade
	readonly publicEncryptionKeyProvider: PublicEncryptionKeyProvider
	readonly publicIdentityKeyProvider: PublicIdentityKeyProvider
	readonly blobAccessTokenFacade: BlobAccessTokenFacade
	readonly blobFacade: BlobFacade
	readonly userManagementFacade: UserManagementFacade
	readonly recoverCodeFacade: RecoverCodeFacade
	readonly restInterface: EntityRestInterface
	readonly serviceExecutor: IServiceExecutor
	readonly cryptoFacade: CryptoFacade
	readonly cacheStorage: ExposedCacheStorage
	readonly sqlCipherFacade: SqlCipherFacade
	readonly random: WorkerRandomizer
	readonly eventBus: ExposedEventBus
	readonly entropyFacade: EntropyFacade
	readonly workerFacade: WorkerFacade
	readonly contactFacade: ContactFacade
	readonly applicationTypesFacade: ApplicationTypesFacade
	readonly identityKeyCreator: IdentityKeyCreator
	readonly driveFacade: DriveFacade
}
