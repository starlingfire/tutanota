import { pureComponent } from "@tutao/gui-base"
import m from "mithril"
import { IconButton } from "@tutao/gui-base"
import { Icons } from "@tutao/gui-base"

export const EnterMultiselectIconButton = pureComponent(({ clickAction }: { clickAction: () => unknown }) =>
	m(IconButton, {
		icon: Icons.CircleCheckOutline,
		title: "selectMultiple_action",
		click: () => {
			clickAction()
		},
	}),
)
