import { LegacyTextField, LegacyTextFieldType } from "@tutao/gui-base"
import { Dialog } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import m, { Children, Component, Vnode } from "mithril"
import { Icons } from "@tutao/gui-base"
import { IconButton } from "@tutao/gui-base"
import { ButtonSize } from "@tutao/gui-base"

export type WhitelabelCustomMetaTagsSettingsAttrs = {
	metaTags: string
	onMetaTagsChanged: ((tags: string) => unknown) | null
}

export class WhitelabelCustomMetaTagsSettings implements Component<WhitelabelCustomMetaTagsSettingsAttrs> {
	view(vnode: Vnode<WhitelabelCustomMetaTagsSettingsAttrs>): Children {
		const { metaTags, onMetaTagsChanged } = vnode.attrs
		const customMetaTagsDefined = metaTags.length > 0
		return m(LegacyTextField, {
			label: "customMetaTags_label",
			value: customMetaTagsDefined ? lang.get("activated_label") : lang.get("deactivated_label"),
			isReadOnly: true,
			injectionsRight: () =>
				onMetaTagsChanged
					? m(IconButton, {
							title: "edit_action",
							click: () => this.showEditMetaTagsDialog(metaTags, onMetaTagsChanged),
							icon: Icons.PenFilled,
							size: ButtonSize.Compact,
						})
					: null,
		})
	}

	private showEditMetaTagsDialog(metaTags: string, onMetaTagsChanged: (tags: string) => unknown) {
		let dialog = Dialog.showActionDialog({
			title: "customMetaTags_label",
			child: {
				view: () =>
					m(LegacyTextField, {
						label: "customMetaTags_label",
						value: metaTags,
						type: LegacyTextFieldType.Area,
						oninput: (value: string) => {
							metaTags = value
						},
					}),
			},
			okAction: (ok) => {
				if (ok) {
					onMetaTagsChanged(metaTags)
					dialog.close()
				}
			},
		})
	}
}
