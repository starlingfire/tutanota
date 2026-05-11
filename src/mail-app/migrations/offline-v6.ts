import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { isAdminClient, isBrowser } from "@tutao/app-env"

/**
 * indexedDB index is no longer needed once migrated to local-store storage index
 */
export class offline6 implements OfflineMigration {
	readonly version: number = 6
	async migrate(storage: OfflineStorage): Promise<void> {
		if (!isBrowser() && !isAdminClient()) {
			const { uint8ArrayToBase64, stringToUtf8Uint8Array } = await import("@tutao/utils")
			const { sha256Hash } = await import("@tutao/crypto")
			const userId = storage.getUserId()
			const userIdAsDbName = uint8ArrayToBase64(sha256Hash(stringToUtf8Uint8Array(userId)))
			indexedDB.deleteDatabase(userIdAsDbName)
		}
	}
}
