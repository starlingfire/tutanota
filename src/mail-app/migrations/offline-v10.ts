import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { SqlCipherFacade } from "../../native-bridge/common/generatedipc/SqlCipherFacade.js"

export class offline10 implements OfflineMigration {
	readonly version: number = 10

	constructor(private readonly sqlCipherFacade: SqlCipherFacade) {}

	async migrate(storage: OfflineStorage): Promise<void> {
		console.log("dropping spam_classification_model, due to refactoring")
		await this.sqlCipherFacade.run(`DROP TABLE IF EXISTS spam_classification_model`, [])
	}
}
