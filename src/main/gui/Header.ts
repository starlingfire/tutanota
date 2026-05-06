import m, { Children, ClassComponent, Vnode } from "mithril"
import { NavBar } from "@tutao/gui-base"
import { isSelectedPrefix, NavButton, NavButtonColor } from "@tutao/gui-base"
import { FeatureType } from "@tutao/app-env"
import { CALENDAR_PREFIX, CONTACTLIST_PREFIX, CONTACTS_PREFIX, DRIVE_PREFIX, MAIL_PREFIX } from "../misc/RouteChange.js"
import { assertMainOrNode } from "@tutao/app-env"
import { OfflineIndicator } from "@tutao/gui-base"
import { OfflineIndicatorViewModel } from "@tutao/gui-base"
import { NewsModel } from "../misc/news/NewsModel.js"
import { locator } from "@tutao/date-gui"
import { ProgressBar } from "@tutao/gui-base"
import { DesktopBaseHeader } from "@tutao/gui-base"
import { layout_size } from "./size"
import { Icons } from "@tutao/gui-base"
import { isDriveEnabled } from "@tutao/common"

assertMainOrNode()

/** Attrs that are used by different header components in the app.  */
export interface AppHeaderAttrs {
	newsModel: NewsModel
	offlineIndicatorModel: OfflineIndicatorViewModel
}

export interface HeaderAttrs extends AppHeaderAttrs {
	rightView?: Children
	handleBackPress?: () => boolean
	/** search bar, only rendered when NOT using bottom navigation */
	searchBar?: () => Children
	/** content in the center of the search bar, where title and local-store status normally are */
	centerContent?: () => Children
	/** adjusts the width of the logo display area, mostly so that the search bar is in the right place*/
	firstColWidth?: number
}

export class Header implements ClassComponent<HeaderAttrs> {
	view({ attrs }: Vnode<HeaderAttrs>): Children {
		return m(DesktopBaseHeader, { firstColWidth: attrs.firstColWidth ?? layout_size.first_col_max_width }, [
			m(ProgressBar, { progress: attrs.offlineIndicatorModel.getProgress() }),
			this.renderNavigation(attrs),
		])
	}

	/**
	 * render the search and navigation bar in three-column layouts. if there is a navigation, also render an local-store indicator.
	 * @private
	 */
	private renderNavigation(attrs: HeaderAttrs): Children {
		return [
			attrs.searchBar ? m(".ml-4.flex-grow", attrs.searchBar()) : null,
			m(".flex-grow.flex.justify-end.items-center.pr-8", [
				m(OfflineIndicator, attrs.offlineIndicatorModel.getCurrentAttrs()),
				m(".nav-bar-spacer"),
				m(NavBar, this.renderButtons()),
			]),
		]
	}

	private renderButtons(): Children {
		// We assign click listeners to buttons to move focus correctly if the view is already open
		return [
			m(NavButton, {
				label: "emails_label",
				icon: () => Icons.MailFilled,
				href: MAIL_PREFIX,
				isSelectedPrefix: MAIL_PREFIX,
				colors: NavButtonColor.Header,
			}),
			// not available for external mailboxes
			locator.logins.isInternalUserLoggedIn() && !locator.logins.isEnabled(FeatureType.DisableContacts)
				? m(NavButton, {
						label: "contacts_label",
						icon: () => Icons.PeopleFilled,
						href: CONTACTS_PREFIX,
						isSelectedPrefix: isSelectedPrefix(CONTACTS_PREFIX) || isSelectedPrefix(CONTACTLIST_PREFIX),
						colors: NavButtonColor.Header,
					})
				: null,
			// not available for external mailboxes
			locator.logins.isInternalUserLoggedIn() && !locator.logins.isEnabled(FeatureType.DisableCalendar)
				? m(NavButton, {
						label: "calendar_label",
						icon: () => Icons.CalendarFilled,
						href: CALENDAR_PREFIX,
						colors: NavButtonColor.Header,
						click: () => m.route.get().startsWith(CALENDAR_PREFIX),
					})
				: null,
			isDriveEnabled(locator.logins)
				? m(NavButton, {
						label: "driveView_action",
						icon: () => Icons.DriveFilled,
						href: DRIVE_PREFIX,
						colors: NavButtonColor.Header,
						click: () => m.route.get().startsWith(DRIVE_PREFIX),
					})
				: null,
		]
	}
}
