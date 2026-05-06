import { tutanotaTypeRefs } from "@tutao/typerefs"
import { EntityClient } from "@tutao/network"
import { assertWorkerOrNode } from "@tutao/app-env"
import { SetupMultipleError } from "@tutao/network"
import { ImportError } from "../common-min/ImportError"

assertWorkerOrNode()

export class ContactFacade {
	constructor(private readonly entityClient: EntityClient) {}

	async importContactList(contacts: ReadonlyArray<tutanotaTypeRefs.Contact>, contactListId: Id): Promise<void> {
		try {
			await this.entityClient.setupMultipleEntities(contactListId, contacts)
		} catch (e) {
			console.error(e)
			if (e instanceof SetupMultipleError) {
				console.error("Importing contacts failed", e)
				throw new ImportError(e.errors[0], "Could not import all contacts", e.failedInstances.length)
			}
			throw e
		}
	}
}
