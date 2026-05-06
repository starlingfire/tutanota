import m, { Children, Component, Vnode } from "mithril"
import { ListColumnWrapper } from "@tutao/main"
import { theme } from "@tutao/main"
import { ColumnEmptyMessageBox } from "@tutao/gui-base"
import { createInitialTemplateListIfAllowed } from "@tutao/mail-editor"
import { showTemplateEditor } from "./TemplateEditor"
import { BaseSearchBar, BaseSearchBarAttrs } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import { IconButton } from "@tutao/gui-base"
import { Icons } from "@tutao/gui-base"

export type DummyTemplateListViewAttrs = void

export class DummyTemplateListView implements Component<DummyTemplateListViewAttrs> {
	private searchQuery: string = ""

	view(vnode: Vnode<DummyTemplateListViewAttrs>): Children {
		return m(
			ListColumnWrapper,
			{
				headerContent: m(
					".flex.flex-space-between.center-vertically.plr-24",
					m(BaseSearchBar, {
						text: this.searchQuery,
						onInput: (text) => (this.searchQuery = text),
						busy: false,
						onKeyDown: (e) => e.stopPropagation(),
						onClear: () => {
							this.searchQuery = ""
						},
						placeholder: lang.get("searchTemplates_placeholder"),
					} satisfies BaseSearchBarAttrs),
					m(
						".mr-negative-8",
						m(IconButton, {
							title: "addTemplate_label",
							icon: Icons.Plus,
							click: () => {
								// SettingsView will reroute to the folder for the newly created template list (if there is one)
								createInitialTemplateListIfAllowed().then((groupRoot) => {
									if (groupRoot) {
										showTemplateEditor(null, groupRoot)
									}
								})
							},
						}),
					),
				),
			},
			m(
				".fill-absolute.overflow-hidden",
				m(ColumnEmptyMessageBox, {
					color: theme.on_surface_variant,
					icon: Icons.Template,
					message: "noEntries_msg",
				}),
			),
		)
	}
}
