import { pureComponent } from "../../gui-base/PureComponent"
import m from "mithril"
import { IconButton } from "../../gui-base/IconButton"
import { Icons } from "../../gui-base/icons/Icons"

export const EnterMultiselectIconButton = pureComponent(({ clickAction }: { clickAction: () => unknown }) =>
	m(IconButton, {
		icon: Icons.CircleCheckOutline,
		title: "selectMultiple_action",
		click: () => {
			clickAction()
		},
	}),
)
