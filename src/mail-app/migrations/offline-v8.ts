import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { SqlCipherFacade } from "../../native-bridge/common/generatedipc/types/SqlCipherFacade.js"

const VERSION = 8
export class offline8 extends OfflineMigration {
	constructor(private readonly sqlCipherFacade: SqlCipherFacade) {
		super(VERSION)
	}

	async migrate(storage: OfflineStorage) {
		const { KeyVerificationTableDefinitions } = await import("../../local-store/IdentityKeyTrustDatabase.js")

		console.log("migrating from trusted_identities to identity_store")
		await this.sqlCipherFacade.run(`DROP TABLE IF EXISTS trusted_identities`, [])
		await this.sqlCipherFacade.run(KeyVerificationTableDefinitions.identity_store.definition, [])
	}
}
