import { IconButtonAttrs } from "@tutao/gui-base"
import m, { Children, Component, Vnode } from "mithril"
import { Icons } from "@tutao/gui-base"
import { BaseButton } from "@tutao/gui-base"
import { Icon, IconSize } from "@tutao/gui-base"
import { theme } from "@tutao/main"

type TodayIconButtonAttrs = Pick<IconButtonAttrs, "click">

/**
 * Button that has a current day number displayed in it.
 */
export class TodayIconButton implements Component<TodayIconButtonAttrs> {
	view({ attrs }: Vnode<TodayIconButtonAttrs>): Children {
		return m(BaseButton, {
			label: "today_label",
			onclick: attrs.click,
			icon: m(Icon, {
				container: "div",
				class: "center-h svg-text-content-bg",
				size: IconSize.PX24,
				svgParameters: { date: new Date().getDate().toString() },
				icon: Icons.Today,
				style: {
					fill: theme.on_surface_variant,
				},
			}),
			class: "icon-button state-bg",
		})
	}
}
