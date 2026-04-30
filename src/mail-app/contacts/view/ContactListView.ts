import m, { Children, ClassComponent, Vnode } from "mithril"
import { tutanotaTypeRefs } from "@tutao/typerefs"
import { component_size } from "../../../main/gui/size"
import { ListColumnWrapper } from "../../../main/gui/ListColumnWrapper"
import { assertMainOrNode } from "@tutao/app-env"
import { List, ListAttrs, MultiselectMode, RenderConfig, ViewHolder } from "../../../gui-base/List.js"
import { ContactRow } from "./ContactRow.js"
import { ContactViewModel } from "./ContactViewModel.js"
import ColumnEmptyMessageBox from "../../../gui-base/ColumnEmptyMessageBox.js"
import { theme } from "../../../main/gui/theme.js"
import { styles } from "../../../main/gui/styles.js"
import { shouldAlwaysShowMultiselectCheckbox } from "../../../main/gui/SelectableRowContainer.js"
import { SearchToken } from "../../../common/utils/QueryTokenUtils"
import { Icons } from "../../../gui-base/icons/Icons"

assertMainOrNode()

export interface ContactListViewAttrs {
	onSingleSelection: () => unknown
	contactViewModel: ContactViewModel
}

type Contact = tutanotaTypeRefs.Contact

export class ContactListView implements ClassComponent<ContactListViewAttrs> {
	private contactViewModel: ContactViewModel | null = null

	view({ attrs: { contactViewModel, onSingleSelection } }: Vnode<ContactListViewAttrs>): Children {
		this.contactViewModel = contactViewModel
		return m(
			ListColumnWrapper,
			{
				headerContent: null,
			},
			contactViewModel.listModel.isEmptyAndDone()
				? m(ColumnEmptyMessageBox, {
						color: theme.on_surface_variant,
						message: "noContacts_msg",
						icon: Icons.PeopleFilled,
					})
				: m(List, {
						renderConfig: this.renderConfig,
						state: contactViewModel.listState(),
						// should not be called anyway
						onLoadMore: () => {},
						onRetryLoading: () => {
							contactViewModel.listModel.retryLoading()
						},
						onSingleSelection: (item: Contact) => {
							contactViewModel.listModel.onSingleSelection(item)
							onSingleSelection()
						},
						onSingleTogglingMultiselection: (item: Contact) => {
							contactViewModel.listModel.onSingleInclusiveSelection(item, styles.isSingleColumnLayout())
						},
						onRangeSelectionTowards: (item: Contact) => {
							contactViewModel.listModel.selectRangeTowards(item)
						},
						onStopLoading() {
							contactViewModel.listModel.stopLoading()
						},
					} satisfies ListAttrs<Contact, KindaContactRow>),
		)
	}

	private readonly renderConfig: RenderConfig<Contact, KindaContactRow> = {
		itemHeight: component_size.list_row_height,
		multiselectionAllowed: MultiselectMode.Enabled,
		swipe: null,
		createElement: (dom) => {
			return new KindaContactRow(dom, (item) => this.contactViewModel?.listModel.onSingleExclusiveSelection(item))
		},
	}
}

export class KindaContactRow implements ViewHolder<Contact> {
	readonly cr: ContactRow
	entity: Contact | null = null

	constructor(
		dom: HTMLElement,
		onToggleSelection: (item: Contact) => unknown,
		shouldShowCheckbox: () => boolean = () => shouldAlwaysShowMultiselectCheckbox(),
		private readonly getHighlightedStrings?: () => readonly SearchToken[],
	) {
		this.cr = new ContactRow(onToggleSelection, shouldShowCheckbox, getHighlightedStrings)
		m.render(dom, this.cr.render())
	}

	update(item: Contact, selected: boolean, multiselect: boolean) {
		this.entity = item
		this.cr.update(item, selected, multiselect)
	}

	render(): Children {
		return this.cr.render()
	}
}
