import { EntityClient } from "../../network/EntityClient"
import { ContactModel } from "../../main/contactsFunctionality/ContactModel"
import { lang } from "../../main/misc/LanguageViewModel"
import { Router } from "../../main/gui/ScopedRouter"
import { ContactEditor } from "./ContactEditor"
import { CONTACTS_PREFIX } from "../../main/misc/RouteChange"
import { QuickAction } from "../../main/misc/quickactions/QuickActionsModel"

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
