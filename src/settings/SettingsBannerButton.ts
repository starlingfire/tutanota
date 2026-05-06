import { TranslationKey } from "@tutao/main"
import { ClickHandler } from "@tutao/gui-base"
import m from "mithril"
import { BannerButton } from "@tutao/gui-base"
import { theme } from "@tutao/main"

/// Renders a banner button used in the onboarding wizard and notification permission dialog
export function renderSettingsBannerButton(text: TranslationKey, onclick: ClickHandler, isDisabled?: boolean, classes?: string) {
	return m(BannerButton, {
		text,
		borderColor: theme.primary,
		color: theme.primary,
		class: "b full-width button-content " + classes,
		click: (event: MouseEvent, dom: HTMLElement) => {
			onclick(event, dom)
		},
		disabled: isDisabled ?? undefined,
	})
}
