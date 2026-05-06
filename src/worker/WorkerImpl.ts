import { MessageDispatcher } from "@tutao/native-bridge/shared"
import { BookingFacade } from "@tutao/worker-lazy"
import { RestClient, restError } from "@tutao/rest-client"
import { assertWorkerOrNode, isMainOrNode, ProgrammingError } from "@tutao/app-env"
import { initLocator, locator, resetLocator } from "./WorkerLocator.js"
import type { BrowserData } from "@tutao/app-env"
import { CryptoFacade } from "./facades/CryptoFacade.js"
import type { GiftCardFacade } from "@tutao/worker-lazy"
import type { LoginFacade } from "./facades/LoginFacade.js"
import type { CustomerFacade } from "@tutao/worker-lazy"
import type { GroupManagementFacade } from "@tutao/worker-lazy"
import { ConfigurationDatabase } from "@tutao/worker-lazy"
import { CalendarFacade } from "@tutao/worker-lazy"
import { MailFacade } from "@tutao/worker-lazy"
import { ShareFacade } from "@tutao/worker-lazy"
import { CounterFacade } from "@tutao/network"
import { MailAddressFacade } from "@tutao/worker-lazy"
import { UserManagementFacade } from "@tutao/worker-lazy"
import { DelayedImpls, exposeLocalDelayed, exposeRemote } from "@tutao/common"
import { CryptoWrapper, random } from "@tutao/crypto"
import { NativeInterface, SqlCipherFacade } from "@tutao/native-bridge/common"
import { Commands, Request } from "@tutao/native-bridge/shared"
import type { EntityRestInterface } from "@tutao/network"
import { IServiceExecutor } from "@tutao/network"
import { BlobFacade } from "@tutao/worker-lazy"
import { BlobAccessTokenFacade } from "@tutao/network"
import { EntropyFacade } from "./facades/EntropyFacade.js"
import { WorkerFacade } from "./facades/WorkerFacade.js"
import { WebWorkerTransport } from "@tutao/common"
import { ContactFacade } from "@tutao/worker-lazy"
import { RecoverCodeFacade } from "@tutao/worker-lazy"
import { CacheManagementFacade } from "@tutao/worker-lazy"
import { ExposedEventBus, MainInterface, WorkerRandomizer } from "./workerInterfaces.js"
import { CryptoError } from "@tutao/crypto/error"
import { AsymmetricCryptoFacade } from "./facades/AsymmetricCryptoFacade.js"
import { KeyVerificationFacade } from "@tutao/worker-lazy"
import { PublicEncryptionKeyProvider } from "./facades/PublicEncryptionKeyProvider.js"
import { MailExportFacade } from "@tutao/worker-lazy"
import { BulkMailLoader } from "@tutao/worker-search"
import { ApplicationTypesFacade } from "@tutao/instance-pipeline"
import { Indexer } from "@tutao/worker-search"
import { SearchFacade } from "@tutao/worker-search"
import { ContactSearchFacade } from "@tutao/worker-search"
import { IdentityKeyCreator } from "@tutao/worker-lazy"
import { PublicIdentityKeyProvider } from "./facades/PublicIdentityKeyProvider"
import { AutosaveFacade } from "@tutao/worker-lazy"
import { SpamClassifier } from "@tutao/spam-classifier"
import { DriveFacade } from "@tutao/worker-lazy"
import { errorToObj } from "@tutao/utils"
import { objToError } from "@tutao/common"
import { ExposedCacheStorage } from "@tutao/local-store"

assertWorkerOrNode()

/** Interface of the facades exposed by the worker, basically interface for the worker itself */
export interface WorkerInterface {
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
	readonly indexerFacade: Indexer
	readonly searchFacade: SearchFacade
	readonly contactSearchFacade: ContactSearchFacade
	readonly bookingFacade: BookingFacade
	readonly mailAddressFacade: MailAddressFacade
	readonly keyVerificationFacade: KeyVerificationFacade
	readonly blobAccessTokenFacade: BlobAccessTokenFacade
	readonly blobFacade: BlobFacade
	readonly userManagementFacade: UserManagementFacade
	readonly recoverCodeFacade: RecoverCodeFacade
	readonly restInterface: EntityRestInterface
	readonly serviceExecutor: IServiceExecutor
	readonly cryptoWrapper: CryptoWrapper
	readonly publicEncryptionKeyProvider: PublicEncryptionKeyProvider
	readonly publicIdentityKeyProvider: PublicIdentityKeyProvider
	readonly asymmetricCryptoFacade: AsymmetricCryptoFacade
	readonly cryptoFacade: CryptoFacade
	readonly cacheStorage: ExposedCacheStorage
	readonly sqlCipherFacade: SqlCipherFacade
	readonly random: WorkerRandomizer
	readonly eventBus: ExposedEventBus
	readonly entropyFacade: EntropyFacade
	readonly workerFacade: WorkerFacade
	readonly contactFacade: ContactFacade
	readonly mailExportFacade: MailExportFacade
	readonly bulkMailLoader: BulkMailLoader
	readonly applicationTypesFacade: ApplicationTypesFacade
	readonly identityKeyCreator: IdentityKeyCreator
	readonly spamClassifier: SpamClassifier
	readonly autosaveFacade: AutosaveFacade
	readonly driveFacade: DriveFacade
}

type WorkerRequest = Request<WorkerRequestType>

export class WorkerImpl implements NativeInterface {
	private readonly _scope: DedicatedWorkerGlobalScope
	private readonly _dispatcher: MessageDispatcher<MainRequestType, WorkerRequestType>

	constructor(self: DedicatedWorkerGlobalScope) {
		this._scope = self
		this._dispatcher = new MessageDispatcher(new WebWorkerTransport(this._scope), this.queueCommands(this.exposedInterface), "worker-main", objToError)
	}

	async init(browserData: BrowserData): Promise<void> {
		// import("tuta-sdk").then(async (module) => {
		// 	// await module.default("wasm/tutasdk.wasm")
		// 	const entityClient = new module.EntityClient()
		// 	const typeRef = new module.TypeRef("tutanota", "Mail")
		// 	console.log("result from rust: ", awai t entityClient.load_element(typeRef, "myId"))
		// 	typeRef.free()
		// 	entityClient.free()
		// })

		await initLocator(this, browserData)
		const workerScope = this._scope

		// only register oncaught error handler if we are in the *real* worker scope
		// Otherwise uncaught error handler might end up in an infinite loop for test cases.
		if (workerScope && !isMainOrNode()) {
			workerScope.addEventListener("unhandledrejection", (event: PromiseRejectionEvent) => {
				this.sendError(event.reason)
			})

			// @ts-ignore
			workerScope.onerror = (e: string | Event, source, lineno, colno, error) => {
				console.error("workerImpl.onerror", e, source, lineno, colno, error)

				if (error instanceof Error) {
					this.sendError(error)
				} else {
					// @ts-ignore
					const err = new Error(e)
					// @ts-ignore
					err.lineNumber = lineno
					// @ts-ignore
					err.columnNumber = colno
					// @ts-ignore
					err.fileName = source
					this.sendError(err)
				}

				return true
			}
		}
	}

	get exposedInterface(): DelayedImpls<WorkerInterface> {
		return {
			async loginFacade() {
				return locator.login
			},

			async customerFacade() {
				return locator.customer()
			},

			async giftCardFacade() {
				return locator.giftCards()
			},

			async groupManagementFacade() {
				return locator.groupManagement()
			},
			async identityKeyCreator() {
				return locator.identityKeyCreator()
			},

			async configFacade() {
				return locator.configFacade()
			},

			async calendarFacade() {
				return locator.calendar()
			},

			async mailFacade() {
				return locator.mail()
			},

			async shareFacade() {
				return locator.share()
			},

			async cacheManagementFacade() {
				return locator.cacheManagement()
			},

			async counterFacade() {
				return locator.counters()
			},

			async indexerFacade() {
				return locator.indexer()
			},

			async searchFacade() {
				return locator.search()
			},

			async contactSearchFacade() {
				return locator.contactSearch()
			},

			async bookingFacade() {
				return locator.booking()
			},

			async mailAddressFacade() {
				return locator.mailAddress()
			},

			async keyVerificationFacade() {
				return locator.keyVerification()
			},

			async blobAccessTokenFacade() {
				return locator.blobAccessToken
			},

			async blobFacade() {
				return locator.blob()
			},

			async userManagementFacade() {
				return locator.userManagement()
			},

			async recoverCodeFacade() {
				return locator.recoverCode()
			},

			async restInterface() {
				return locator.cache
			},

			async serviceExecutor() {
				return locator.serviceExecutor
			},

			async cryptoWrapper() {
				return locator.cryptoWrapper
			},

			async publicEncryptionKeyProvider() {
				return locator.publicEncryptionKeyProvider
			},

			async publicIdentityKeyProvider() {
				return locator.publicIdentityKeyProvider
			},

			async asymmetricCryptoFacade() {
				return locator.asymmetricCrypto
			},

			async cryptoFacade() {
				return locator.crypto
			},

			async cacheStorage() {
				return locator.cacheStorage
			},

			async sqlCipherFacade() {
				return locator.sqlCipherFacade
			},

			async random() {
				return {
					async generateRandomNumber(nbrOfBytes: number) {
						return random.generateRandomNumber(nbrOfBytes)
					},
				}
			},

			async eventBus() {
				return locator.eventBusClient
			},

			async entropyFacade() {
				return locator.entropyFacade
			},

			async workerFacade() {
				return locator.workerFacade
			},

			async contactFacade() {
				return locator.contactFacade()
			},
			async bulkMailLoader() {
				return locator.bulkMailLoader()
			},
			async mailExportFacade() {
				return locator.mailExportFacade()
			},
			async applicationTypesFacade() {
				return locator.applicationTypesFacade
			},
			async autosaveFacade() {
				return locator.autosaveFacade()
			},
			async spamClassifier() {
				return locator.spamClassifier()
			},
			async driveFacade() {
				return locator.driveFacade()
			},
		}
	}

	queueCommands(exposedWorker: DelayedImpls<WorkerInterface>): Commands<WorkerRequestType> {
		return {
			setup: async (message) => {
				console.error("WorkerImpl: setup was called after bootstrap! message: ", message)
			},
			testEcho: (message) =>
				Promise.resolve({
					msg: ">>> " + message.args[0].msg,
				}),
			testError: (message) => {
				const errorTypes = {
					ProgrammingError,
					CryptoError,
					NotAuthenticatedError: restError.NotAuthenticatedError,
				}
				// @ts-ignore
				let ErrorType = errorTypes[message.args[0].errorType]
				return Promise.reject(new ErrorType(`wtf: ${message.args[0].errorType}`))
			},
			reset: (message: WorkerRequest) => {
				return resetLocator()
			},
			restRequest: (message: WorkerRequest) => {
				// This horror is to add auth headers to the admin client
				const args = message.args as Parameters<RestClient["request"]>
				let [path, method, options] = args
				options = options ?? {}
				options.headers = { ...locator.user.createAuthHeaders(), ...options.headers }
				return locator.restClient.request(path, method, options)
			},

			facade: exposeLocalDelayed<DelayedImpls<WorkerInterface>, WorkerRequestType>(exposedWorker),
		}
	}

	invokeNative(requestType: string, args: ReadonlyArray<unknown>): Promise<any> {
		return this._dispatcher.postRequest(new Request("execNative", [requestType, args]))
	}

	getMainInterface(): MainInterface {
		return exposeRemote<MainInterface>((request) => this._dispatcher.postRequest(request))
	}

	sendError(e: Error): Promise<void> {
		return this._dispatcher.postRequest(new Request("error", [errorToObj(e)]))
	}
}
