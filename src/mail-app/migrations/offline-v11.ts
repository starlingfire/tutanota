import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { ApplicationTypesFacade } from "@tutao/instance-pipeline"

const VERSION = 11
export class offline11 extends OfflineMigration {
	constructor(private readonly applicationTypesFacade: ApplicationTypesFacade) {
		super(VERSION)
	}

	async migrate(storage: OfflineStorage) {
		console.log("removing applicationTypes json files to re-initialize from server")
		await this.applicationTypesFacade.invalidateApplicationTypes()
	}
}
