import { showPlanUpgradeRequiredDialog } from "@tutao/main"
import { Icons } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import m, { Children, Component, Vnode } from "mithril"
import { LegacyTextField } from "@tutao/gui-base"
import { IconButton } from "@tutao/gui-base"
import { ButtonSize } from "@tutao/gui-base"
import { getAvailablePlansWithWhitelabel } from "../subscription/utils/SubscriptionUtils.js"
import { UpgradePromptType } from "@tutao/app-env"

export type WhitelabelStatusSettingsAttrs = {
	isWhitelabelActive: boolean
}

export class WhitelabelStatusSettings implements Component<WhitelabelStatusSettingsAttrs> {
	view({ attrs }: Vnode<WhitelabelStatusSettingsAttrs>): Children {
		const { isWhitelabelActive } = attrs
		return m(LegacyTextField, {
			label: "state_label",
			value: isWhitelabelActive ? lang.get("active_label") : lang.get("deactivated_label"),
			isReadOnly: true,
			injectionsRight: () => (isWhitelabelActive ? null : this.renderEnable()),
		})
	}

	private renderEnable(): Children {
		return m(IconButton, {
			title: "whitelabelDomain_label",
			click: async () => {
				const plansWithWhitelabel = await getAvailablePlansWithWhitelabel()
				showPlanUpgradeRequiredDialog(UpgradePromptType.WHITELABEL, plansWithWhitelabel)
			},
			icon: Icons.PenFilled,
			size: ButtonSize.Compact,
		})
	}
}
