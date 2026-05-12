import { Children, Component } from "mithril"
import { TopLevelAttrs } from "../../ui/base/TopLevelView.js"
import { DrawerMenuAttrs } from "../../ui/nav/DrawerMenu.js"
import { AppHeaderAttrs } from "../../ui/Header.js"
import { LoginController } from "../api/main/LoginController.js"
import { entityUpdateUtils } from "../../meta"

/** UI component shown in the second column of settings. */
export interface UpdatableSettingsViewer extends Component {
	entityEventsReceived(updates: ReadonlyArray<entityUpdateUtils.EntityUpdateData>): Promise<unknown>
}

/** UI component shown in the third column of settings. Not actually a Mithril component. */
export interface UpdatableSettingsDetailsViewer {
	renderView(): Children

	entityEventsReceived(updates: ReadonlyArray<entityUpdateUtils.EntityUpdateData>): Promise<unknown>
}

export interface SettingsViewAttrs extends TopLevelAttrs {
	drawerAttrs: DrawerMenuAttrs
	header: AppHeaderAttrs
	logins: LoginController
}

export interface CalendarSettingsViewAttrs extends TopLevelAttrs {
	header: AppHeaderAttrs
	logins: LoginController
}
