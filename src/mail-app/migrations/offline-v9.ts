import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { SqlCipherFacade } from "../../native-bridge/common/generatedipc/SqlCipherFacade.js"

export class offline9 implements OfflineMigration {
	readonly version: number = 9
	constructor(private readonly sqlCipherFacade: SqlCipherFacade) {}
	async migrate(storage: OfflineStorage) {
		console.log("dropping spam_classification_training_data and spam_classification_model, due to new fields")
		await this.sqlCipherFacade.run(`DROP TABLE IF EXISTS spam_classification_training_data`, [])
		await this.sqlCipherFacade.run(`DROP TABLE IF EXISTS spam_classification_model`, [])
	}
}
