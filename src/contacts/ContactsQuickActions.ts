import { EntityClient } from "@tutao/network"
import { ContactModel } from "@tutao/main"
import { lang } from "@tutao/main"
import { Router } from "@tutao/main"
import { ContactEditor } from "./ContactEditor"
import { CONTACTS_PREFIX } from "@tutao/main"
import { QuickAction } from "@tutao/main"

export async function quickContactsActions(contactModel: ContactModel, router: Router, entityClient: EntityClient): Promise<readonly QuickAction[]> {
	const newContactAction: QuickAction = {
		description: lang.getTranslationText("newContact_action"),
		exec: async () => {
			const contactListId = await contactModel.getContactListId()
			if (contactListId) {
				new ContactEditor(entityClient, null, contactListId).show()
			}
		},
	}

	const contactTabAction: QuickAction = {
		description: lang.getTranslationText("contacts_label"),
		exec: () => router.routeTo(CONTACTS_PREFIX, {}),
	}

	return [contactTabAction, newContactAction]
}
