import { CacheStorageInitReturn, EphemeralStorageArgs, OfflineStorageArgs } from "../../common/api/worker/rest/CacheStorageProxy"

export interface CacheStorageLateInitializer {
	initialize(args: OfflineStorageArgs | EphemeralStorageArgs): Promise<CacheStorageInitReturn>

	deInitialize(): Promise<void>
}
