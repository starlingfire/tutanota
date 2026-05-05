import { EventBusClient } from "./EventBusClient.js"
import { LoginFacade, LoginListener } from "./facades/LoginFacade.js"
import { WebsocketConnectivityListener } from "../main/misc/WebsocketConnectivityModel.js"
import { ExposedProgressTracker } from "../main/ProgressTracker.js"
import { ExposedEventController } from "../main/EventController.js"
import { ExposedOperationProgressTracker } from "../main/OperationProgressTracker.js"
import { InfoMessageHandler } from "../main/gui/InfoMessageHandler.js"
import { CustomerFacade } from "../worker-lazy/CustomerFacade.js"
import { GiftCardFacade } from "../worker-lazy/GiftCardFacade.js"
import { GroupManagementFacade } from "../worker-lazy/GroupManagementFacade.js"
import { ConfigurationDatabase } from "../worker-lazy/ConfigurationDatabase.js"
import { CalendarFacade } from "../worker-lazy/CalendarFacade.js"
import { MailFacade } from "../worker-lazy/MailFacade.js"
import { ShareFacade } from "../worker-lazy/ShareFacade.js"
import { CacheManagementFacade } from "../worker-lazy/CacheManagementFacade.js"
import { CounterFacade } from "../network/CounterFacade.js"
import { BookingFacade } from "../worker-lazy/BookingFacade.js"
import { MailAddressFacade } from "../worker-lazy/MailAddressFacade.js"
import { BlobAccessTokenFacade } from "../network/BlobAccessTokenFacade.js"
import { BlobFacade } from "../worker-lazy/BlobFacade.js"
import { UserManagementFacade } from "../worker-lazy/UserManagementFacade.js"
import { RecoverCodeFacade } from "../worker-lazy/RecoverCodeFacade.js"
import { EntityRestInterface } from "@tutao/network"
import { IServiceExecutor } from "../network/ServiceRequest.js"
import { CryptoFacade } from "./facades/CryptoFacade.js"
import { SqlCipherFacade } from "@tutao/native-bridge/common"
import { EntropyFacade } from "./facades/EntropyFacade.js"
import { WorkerFacade } from "./facades/WorkerFacade.js"
import { ContactFacade } from "../worker-lazy/ContactFacade.js"
import { SyncTracker } from "../main/SyncTracker.js"
import { KeyVerificationFacade } from "../worker-lazy/KeyVerificationFacade"
import { ApplicationTypesFacade } from "../instance-pipeline/ApplicationTypesFacade"
import { PublicEncryptionKeyProvider } from "./facades/PublicEncryptionKeyProvider"
import { IdentityKeyCreator } from "../worker-lazy/IdentityKeyCreator"
import { PublicIdentityKeyProvider } from "./facades/PublicIdentityKeyProvider"
import { DriveFacade } from "../worker-lazy/DriveFacade"
import { TransferProgressDispatcher } from "../main/TransferProgressDispatcher"
import { ExposedCacheStorage } from "../local-store/CacheStorage"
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
