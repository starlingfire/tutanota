import m, { Children, Component, Vnode } from "mithril"
import { Dialog } from "@tutao/gui-base"
import { SectionButton } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import { UserSatisfactionDialogPage } from "../UserSatisfactionDialog.js"
import { Icons } from "@tutao/gui-base"
import { Card } from "@tutao/gui-base"
import { client } from "@tutao/app-env"
import { px } from "@tutao/main"
import { theme } from "@tutao/main"
import { DynamicColorSvg } from "@tutao/gui-base"

interface DissatisfactionPageAttrs {
	dialog: Dialog
	navigate: (page: UserSatisfactionDialogPage) => void
}

export class DissatisfactionPage implements Component<DissatisfactionPageAttrs> {
	private dialog: Dialog | null = null

	oncreate(vnode: Vnode<DissatisfactionPageAttrs>): void {
		this.dialog = vnode.attrs.dialog
	}

	view({ attrs: { dialog, navigate } }: Vnode<DissatisfactionPageAttrs>): Children {
		return m(
			"div.flex.flex-column.height-100p.gap-16",
			{
				style: {
					padding: "1em 0",
				},
			},
			m(
				".pb-16.block.center-h",
				{
					style: {
						width: "80%",
						maxWidth: px(320),
					},
				},
				m(DynamicColorSvg, {
					path: `${window.tutao.appState.prefixWithoutFile}/images/dynamic-color-svg/feedback.svg`,
				}),
			),
			m(
				".text-center",
				{
					style: {
						padding: "1em 0",
					},
				},
				[m(".h1", lang.get("ratingDissatisfied_title")), m("p", { style: { margin: 0 } }, lang.get("ratingDissatisfied_msg"))],
			),
			m(Card, { shouldDivide: true }, [
				m(SectionButton, {
					leftIcon: {
						icon: Icons.LightbulbOutline,
						title: "ratingSuggestion_label",
						fill: theme.primary,
					},
					text: "ratingSuggestion_label",
					onclick: () => {
						navigate("suggestion")
					},
				}),
				m(SectionButton, {
					leftIcon: {
						icon: Icons.ExclamationOutline,
						title: "ratingNeedUrgentHelp_label",
						fill: theme.primary,
					},
					text: "ratingNeedUrgentHelp_label",
					onclick: () => {
						navigate("contactSupport")
					},
				}),
			]),
		)
	}
}
