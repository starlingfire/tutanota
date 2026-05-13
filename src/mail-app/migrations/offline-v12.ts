import { OfflineMigration } from "../../local-store/OfflineStorageMigrator.js"
import { OfflineStorage } from "../../local-store/OfflineStorage.js"
import { SqlCipherFacade } from "../../native-bridge/common/generatedipc/types/SqlCipherFacade.js"
import { assertNotNull, isEmpty } from "@tutao/utils"
import { sql } from "../../local-store/Sql"
import { CUSTOM_MIN_ID, getTypeString } from "@tutao/meta"
import { untagSqlObject } from "../../local-store/SqlValue"
import { MailSetEntryTypeRef } from "@tutao/entities/tutanota"

const VERSION = 12
/**
 * Delete MailSetEntry ranges that might have been made inconsistent by offline cleaner
 */
export class offline12 extends OfflineMigration {
	constructor(private readonly sqlCipherFacade: SqlCipherFacade) {
		super(VERSION)
	}
	async migrate(storage: OfflineStorage) {
		const { query, params } = sql`SELECT listId
									  FROM ranges
									  WHERE type = ${getTypeString(MailSetEntryTypeRef)}
										AND lower = ${CUSTOM_MIN_ID}`

		const rows = await this.sqlCipherFacade.all(query, params)
		if (isEmpty(rows)) {
			// either no ranges exist yet, or all existing ranges are consistent
			return
		}

		await Promise.all(
			rows.map((row) => {
				const listId = assertNotNull(untagSqlObject(row)["listId"] as Id, "null listId when deleting range")
				console.log("will delete range for list: ", listId)
				storage.deleteRange(MailSetEntryTypeRef, listId)
			}),
		)
	}
}
