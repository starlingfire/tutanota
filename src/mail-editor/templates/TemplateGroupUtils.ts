import { tutanotaTypeRefs } from "@tutao/typerefs"
import { showPlanUpgradeRequiredDialog } from "../../main/misc/SubscriptionDialogs"
import { locator } from "../../date-gui/CommonLocator"
import { FeatureType, UpgradePromptType } from "@tutao/app-env"
import { Dialog } from "../../gui-base/Dialog.js"
import { lang } from "../../main/misc/LanguageViewModel.js"
import { isCustomizationEnabledForCustomer } from "../../common/utils/CustomerUtils.js"

/**
 * @return True if the group has been created.
 */
export async function createInitialTemplateListIfAllowed(): Promise<tutanotaTypeRefs.TemplateGroupRoot | null> {
	const userController = locator.logins.getUserController()
	const customer = await userController.reloadCustomer()
	const { getAvailablePlansWithTemplates } = await import("../../settings/subscription/utils/SubscriptionUtils.js")
	let allowed = (await userController.getPlanConfig()).templates || isCustomizationEnabledForCustomer(customer, FeatureType.BusinessFeatureEnabled)
	if (!allowed) {
		if (userController.isGlobalAdmin()) {
			allowed = await showPlanUpgradeRequiredDialog(UpgradePromptType.TEMPLATE_LIST, await getAvailablePlansWithTemplates())
		} else {
			Dialog.message("contactAdmin_msg")
		}
	}

	if (allowed) {
		const groupId = await locator.groupManagementFacade.createTemplateGroup("")
		return locator.entityClient.load<tutanotaTypeRefs.TemplateGroupRoot>(tutanotaTypeRefs.TemplateGroupRootTypeRef, groupId)
	} else {
		return null
	}
}
