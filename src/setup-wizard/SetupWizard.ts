import { createWizardDialog, WizardPageWrapper, wizardPageWrapper } from "@tutao/gui-base"
import { defer } from "@tutao/utils"
import { SetupCongratulationsPage, SetupCongratulationsPageAttrs } from "./setupwizardpages/SetupCongraulationsPage.js"
import { DeviceConfig } from "@tutao/main"
import { SetupNotificationsPage, SetupNotificationsPageAttrs } from "./setupwizardpages/SetupNotificationsPage.js"
import { DialogType } from "@tutao/gui-base"
import { SetupThemePage, SetupThemePageAttrs } from "./setupwizardpages/SetupThemePage.js"
import { SetupContactsPage, SetupContactsPageAttrs } from "./setupwizardpages/SetupContactsPage.js"
import { SetupLockPage, SetupLockPageAttrs } from "./setupwizardpages/SetupLockPage.js"
import { SystemPermissionHandler } from "@tutao/native-main"
import { WebMobileFacade } from "@tutao/native-main"
import { ContactImporter } from "@tutao/contacts"
import { MobileSystemFacade } from "@tutao/native-bridge/common"
import { NativeContactsSyncManager } from "@tutao/main"
import { locator } from "@tutao/date-gui"
import { PermissionType } from "@tutao/native-bridge/common"
import { CredentialsProvider } from "@tutao/main"

export async function showSetupWizard(
	systemPermissionHandler: SystemPermissionHandler,
	webMobileFacade: WebMobileFacade,
	contactImporter: ContactImporter | null,
	systemFacade: MobileSystemFacade,
	credentialsProvider: CredentialsProvider,
	contactSyncManager: NativeContactsSyncManager | null,
	deviceConfig: DeviceConfig,
	allowContactSyncAndImport: boolean,
): Promise<void> {
	const permissionStatus = await systemPermissionHandler.queryPermissionsState([
		PermissionType.Contacts,
		PermissionType.Notification,
		PermissionType.IgnoreBatteryOptimization,
	])

	let wizardPages: WizardPageWrapper<any>[] = []
	wizardPages.push(wizardPageWrapper(SetupCongratulationsPage, new SetupCongratulationsPageAttrs()))
	wizardPages.push(
		wizardPageWrapper(
			SetupNotificationsPage,
			new SetupNotificationsPageAttrs(
				{
					isNotificationPermissionGranted: permissionStatus.get(PermissionType.Notification) ?? false,
					isBatteryPermissionGranted: permissionStatus.get(PermissionType.IgnoreBatteryOptimization) ?? false,
				},
				webMobileFacade.getIsAppVisible(),
				systemPermissionHandler,
			),
		),
	)
	wizardPages.push(wizardPageWrapper(SetupThemePage, new SetupThemePageAttrs()))
	if (allowContactSyncAndImport && contactSyncManager && contactImporter) {
		wizardPages.push(
			wizardPageWrapper(SetupContactsPage, new SetupContactsPageAttrs(contactSyncManager, contactImporter, systemFacade, allowContactSyncAndImport)),
		)
	}
	wizardPages.push(wizardPageWrapper(SetupLockPage, new SetupLockPageAttrs(locator.systemFacade)))

	const deferred = defer<void>()

	const wizardBuilder = createWizardDialog({
		data: null,
		pages: wizardPages,
		closeAction: async () => {
			deviceConfig.setIsSetupComplete(true)
			deferred.resolve()
		},
		dialogType: DialogType.EditSmall,
	})

	wizardBuilder.dialog.show()
	return deferred.promise
}
