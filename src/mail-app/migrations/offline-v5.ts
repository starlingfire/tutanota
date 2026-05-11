import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"

export class offline5 implements OfflineMigration {
	constructor() {}
	readonly version: number = 5

	async migrate(storage: OfflineStorage): Promise<void> {
		// Offline migrations are not needed anymore after releasing attribute Ids,
		// because we will always store data in the version the server sends the data.
		// From now on, the server always sends data in the activeApplicationVersionsForWritingSum.
		await storage.purgeStorage()
	}
}
