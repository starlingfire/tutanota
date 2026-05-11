import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { ApplicationTypesFacade } from "@tutao/instance-pipeline"

export class offline11 implements OfflineMigration {
	readonly version: number = 11
	constructor(private readonly applicationTypesFacade: ApplicationTypesFacade) {}

	async migrate(storage: OfflineStorage) {
		console.log("removing applicationTypes json files to re-initialize from server")
		await this.applicationTypesFacade.invalidateApplicationTypes()
	}
}
