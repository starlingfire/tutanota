import { Icon, IconSize, lazyIcon } from "@tutao/gui-base"
import { lang, MaybeTranslation } from "../misc/LanguageViewModel.js"
import { ClickHandler } from "@tutao/gui-base"
import m, { Children, Component, Vnode } from "mithril"
import { BaseButton } from "@tutao/gui-base"
import { Icons } from "@tutao/gui-base"
import { lazyStringValue } from "@tutao/utils"

export interface SettingsNavButtonAttrs {
	icon?: lazyIcon
	label: MaybeTranslation
	click: ClickHandler
	href?: string
	class?: string
}

export class SettingsNavButton implements Component<SettingsNavButtonAttrs> {
	view({ attrs }: Vnode<SettingsNavButtonAttrs>): Children {
		const child = m(
			BaseButton,
			{
				label: attrs.label,
				text: m("span.flex-grow", lang.getTranslationText(attrs.label)),
				icon: attrs.icon
					? m(Icon, {
							icon: attrs.icon?.(),
							container: "div",
							class: "center-h",
							size: IconSize.PX20,
						})
					: null,
				onclick: attrs.click,
				class: `flex justify-start full-width gap-16 pl-16 pr-16 items-center`,
			},
			m(Icon, {
				icon: Icons.ChevronRight,
				container: "div",
				class: "center-h items-ends",
				size: IconSize.PX20,
			}),
		)

		if (!attrs.href) {
			return child
		}

		return m(
			m.route.Link,
			{
				href: lazyStringValue(attrs.href),
				title: attrs.label,
				selector: `a.noselect.items-center.click.no-text-decoration ${attrs.class ?? ""}`,
			},
			child,
		)
	}
}
