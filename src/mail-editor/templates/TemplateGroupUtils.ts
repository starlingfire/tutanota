import { tutanotaTypeRefs } from "@tutao/typerefs"
import { showPlanUpgradeRequiredDialog } from "@tutao/main"
import { locator } from "@tutao/date-gui"
import { FeatureType, UpgradePromptType } from "@tutao/app-env"
import { Dialog } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import { isCustomizationEnabledForCustomer } from "@tutao/common"

/**
 * @return True if the group has been created.
 */
export async function createInitialTemplateListIfAllowed(): Promise<tutanotaTypeRefs.TemplateGroupRoot | null> {
	const userController = locator.logins.getUserController()
	const customer = await userController.reloadCustomer()
	const { getAvailablePlansWithTemplates } = await import("@tutao/settings")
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
