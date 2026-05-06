import m, { Children, Component, Vnode } from "mithril"
import type { TranslationKey, MaybeTranslation } from "@tutao/main"
import { lang } from "@tutao/main"
import { theme } from "@tutao/main"
import { font_size, px, size } from "@tutao/main"
import type { lazy } from "@tutao/utils"

export type TextDisplayAreaAttrs = {
	value: string
	label: MaybeTranslation
}

/**
 * Simple text area to display some preformated non-editable text.
 */
export class TextDisplayArea implements Component<TextDisplayAreaAttrs> {
	view(vnode: Vnode<TextDisplayAreaAttrs>): Children {
		return m(".flex.flex-grow.flex-column.text.pt-16", [
			m(
				"label.text-ellipsis.noselect.z1.i.pr-4",
				{
					style: {
						fontSize: px(font_size.small),
					},
				},
				lang.getTranslationText(vnode.attrs.label),
			),
			m(
				".text-pre.flex-grow",
				{
					style: {
						borderBottom: `1px solid ${theme.outline}`,
						lineHeight: px(font_size.line_height_input),
						minHeight: px(font_size.line_height_input),
					},
					isReadOnly: true,
				},
				vnode.attrs.value,
			),
		])
	}
}
