import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { SqlCipherFacade } from "../../native-bridge/common/generatedipc/SqlCipherFacade.js"

export class offline8 implements OfflineMigration {
	readonly version: number = 8
	constructor(private readonly sqlCipherFacade: SqlCipherFacade) {}

	async migrate(storage: OfflineStorage) {
		const { KeyVerificationTableDefinitions } = await import("../../local-store/IdentityKeyTrustDatabase.js")

		console.log("migrating from trusted_identities to identity_store")
		await this.sqlCipherFacade.run(`DROP TABLE IF EXISTS trusted_identities`, [])
		await this.sqlCipherFacade.run(KeyVerificationTableDefinitions.identity_store.definition, [])
	}
}
