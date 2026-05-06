import { EventBusClient } from "./EventBusClient.js"
import { LoginFacade, LoginListener } from "./facades/LoginFacade.js"
import type { WebsocketConnectivityListener } from "../main/misc/WebsocketConnectivityModel"
import type { ExposedProgressTracker } from "../main/ProgressTracker"
import type { ExposedEventController } from "../main/EventController"
import type { ExposedOperationProgressTracker } from "../main/OperationProgressTracker"
import type { InfoMessageHandler } from "../main/gui/InfoMessageHandler"
import { CustomerFacade } from "../worker-lazy/CustomerFacade"
import { GiftCardFacade } from "../worker-lazy/GiftCardFacade"
import { GroupManagementFacade } from "../worker-lazy/GroupManagementFacade"
import { ConfigurationDatabase } from "../worker-lazy/ConfigurationDatabase"
import { CalendarFacade } from "../worker-lazy/CalendarFacade"
import { MailFacade } from "../worker-lazy/MailFacade"
import { ShareFacade } from "../worker-lazy/ShareFacade"
import { CacheManagementFacade } from "../worker-lazy/CacheManagementFacade"
import { CounterFacade } from "@tutao/network"
import { BookingFacade } from "../worker-lazy/BookingFacade"
import { MailAddressFacade } from "../worker-lazy/MailAddressFacade"
import { BlobAccessTokenFacade } from "@tutao/network"
import { BlobFacade } from "../worker-lazy/BlobFacade"
import { UserManagementFacade } from "../worker-lazy/UserManagementFacade"
import { RecoverCodeFacade } from "../worker-lazy/RecoverCodeFacade"
import { EntityRestInterface } from "@tutao/network"
import { IServiceExecutor } from "@tutao/network"
import { CryptoFacade } from "./facades/CryptoFacade.js"
import { SqlCipherFacade } from "@tutao/native-bridge/common"
import { EntropyFacade } from "./facades/EntropyFacade.js"
import { WorkerFacade } from "./facades/WorkerFacade.js"
import { ContactFacade } from "../worker-lazy/ContactFacade"
import type { SyncTracker } from "../main/SyncTracker"
import { KeyVerificationFacade } from "../worker-lazy/KeyVerificationFacade"
import { ApplicationTypesFacade } from "@tutao/instance-pipeline"
import { PublicEncryptionKeyProvider } from "./facades/PublicEncryptionKeyProvider"
import { IdentityKeyCreator } from "../worker-lazy/IdentityKeyCreator"
import { PublicIdentityKeyProvider } from "./facades/PublicIdentityKeyProvider"
import { DriveFacade } from "../worker-lazy/DriveFacade"
import type { TransferProgressDispatcher } from "../main/TransferProgressDispatcher"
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
