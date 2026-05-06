import m, { Children } from "mithril"
import { entityUpdateUtils, sysTypeRefs } from "@tutao/typerefs"
import { LazyLoaded, memoized, noOp } from "@tutao/utils"
import { GroupDetailsView } from "@tutao/settings"
import * as AddGroupDialog from "./AddGroupDialog.js"
import { Icon } from "@tutao/gui-base"
import { Icons } from "@tutao/gui-base"
import { locator } from "@tutao/date-gui"
import { ListColumnWrapper } from "@tutao/main"
import { assertMainOrNode, UpgradePromptType } from "@tutao/app-env"
import { GroupDetailsModel } from "./GroupDetailsModel.js"
import { SelectableRowContainer, SelectableRowSelectedSetter, setVisibility } from "@tutao/main"
import Stream from "mithril/stream"
import { List, ListAttrs, MultiselectMode, RenderConfig } from "@tutao/gui-base"
import { component_size } from "@tutao/main"
import { ListElementListModel } from "@tutao/main"
import { compareGroupInfos } from "@tutao/network"
import * as restError from "@tutao/rest-client/error"
import { listSelectionKeyboardShortcuts, onlySingleSelection, VirtualRow } from "@tutao/gui-base"
import { keyManager } from "@tutao/main"
import { BaseSearchBar, BaseSearchBarAttrs } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import { ColumnEmptyMessageBox } from "@tutao/gui-base"
import { theme } from "@tutao/main"
import { IconButton } from "@tutao/gui-base"
import { ListAutoSelectBehavior } from "@tutao/main"
import { UpdatableSettingsViewer } from "@tutao/settings"

assertMainOrNode()
const className = "group-list"

export class GroupListView implements UpdatableSettingsViewer {
	private searchQuery: string = ""
	private listModel: ListElementListModel<sysTypeRefs.GroupInfo>
	private readonly renderConfig: RenderConfig<sysTypeRefs.GroupInfo, GroupRow> = {
		itemHeight: component_size.list_row_height,
		multiselectionAllowed: MultiselectMode.Disabled,
		swipe: null,
		createElement: (dom) => {
			const groupRow = new GroupRow()
			m.render(dom, groupRow.render())
			return groupRow
		},
	}

	private listId: LazyLoaded<Id>
	private listStateSubscription: Stream<unknown> | null = null

	constructor(
		private readonly updateDetailsViewer: (viewer: GroupDetailsView | null) => unknown,
		private readonly focusDetailsViewer: () => unknown,
	) {
		this.listModel = this.makeListModel()
		this.listId = new LazyLoaded(() => {
			return locator.logins
				.getUserController()
				.reloadCustomer()
				.then((customer) => {
					return customer.teamGroups
				})
		})

		this.listModel.loadInitial()

		this.oncreate = this.oncreate.bind(this)
		this.onremove = this.onremove.bind(this)
		this.view = this.view.bind(this)
	}

	private readonly shortcuts = listSelectionKeyboardShortcuts(MultiselectMode.Disabled, () => this.listModel)

	oncreate() {
		keyManager.registerShortcuts(this.shortcuts)
	}

	view(): Children {
		return m(
			ListColumnWrapper,
			{
				headerContent: m(
					".flex.flex-space-between.center-vertically.plr-24",
					m(BaseSearchBar, {
						text: this.searchQuery,
						onInput: (text) => this.updateQuery(text),
						busy: false,
						onKeyDown: (e) => e.stopPropagation(),
						onClear: () => {
							this.searchQuery = ""
							this.listModel.reapplyFilter()
						},
						placeholder: lang.get("searchMailboxes_placeholder"),
					} satisfies BaseSearchBarAttrs),
					m(
						".mr-negative-8",
						m(IconButton, {
							title: "createSharedMailbox_label",
							icon: Icons.Plus,
							click: () => this.addButtonClicked(),
						}),
					),
				),
			},
			this.listModel.isEmptyAndDone()
				? m(ColumnEmptyMessageBox, {
						color: theme.on_surface_variant,
						icon: Icons.PeopleFilled,
						message: "noEntries_msg",
					})
				: m(List, {
						renderConfig: this.renderConfig,
						state: this.listModel.state,
						onLoadMore: () => this.listModel.loadMore(),
						onRetryLoading: () => this.listModel.retryLoading(),
						onStopLoading: () => this.listModel.stopLoading(),
						onSingleSelection: (item: sysTypeRefs.GroupInfo) => {
							this.listModel.onSingleSelection(item)
							this.focusDetailsViewer()
						},
						onSingleTogglingMultiselection: noOp,
						onRangeSelectionTowards: noOp,
					} satisfies ListAttrs<sysTypeRefs.GroupInfo, GroupRow>),
		)
	}

	onremove() {
		keyManager.unregisterShortcuts(this.shortcuts)

		this.listStateSubscription?.end(true)
	}

	async addButtonClicked() {
		if (await locator.logins.getUserController().isNewPaidPlan()) {
			AddGroupDialog.showAddGroupDialog()
		} else {
			const msg = lang.makeTranslation("upgrade_text", lang.get("newPaidPlanRequired_msg") + " " + lang.get("sharedMailboxesMultiUser_msg"))
			const wizard = await import("@tutao/settings")
			await wizard.showUpgradeWizard({ upgradePromptType: UpgradePromptType.SHARED_MAILBOX, logins: locator.logins, msg })
		}
	}

	async entityEventsReceived(updates: ReadonlyArray<entityUpdateUtils.EntityUpdateData>): Promise<void> {
		for (const update of updates) {
			if (entityUpdateUtils.isUpdateForTypeRef(sysTypeRefs.GroupInfoTypeRef, update) && this.listId.getSync() === update.instanceListId) {
				await this.listModel.entityEventReceived(update.instanceListId, update.instanceId, update.operation)
			} else if (entityUpdateUtils.isUpdateForTypeRef(sysTypeRefs.GroupMemberTypeRef, update)) {
				this.listModel.reapplyFilter()
			}

			m.redraw()
		}
	}

	private makeListModel(): ListElementListModel<sysTypeRefs.GroupInfo> {
		const listModel = new ListElementListModel<sysTypeRefs.GroupInfo>({
			sortCompare: compareGroupInfos,
			fetch: async (_lastFetchedEntity, _count) => {
				// load all entries at once to apply custom sort order
				const listId = await this.listId.getAsync()
				const allGroupInfos = await locator.entityClient.loadAll(sysTypeRefs.GroupInfoTypeRef, listId)

				return { items: allGroupInfos, complete: true }
			},
			loadSingle: async (_listId: Id, elementId: Id) => {
				const listId = await this.listId.getAsync()
				try {
					return await locator.entityClient.load<sysTypeRefs.GroupInfo>(sysTypeRefs.GroupInfoTypeRef, [listId, elementId])
				} catch (e) {
					if (e instanceof restError.NotFoundError) {
						// we return null if the GroupInfo does not exist
						return null
					} else {
						throw e
					}
				}
			},
			autoSelectBehavior: () => ListAutoSelectBehavior.OLDER,
		})

		listModel.setFilter((item: sysTypeRefs.GroupInfo) => this.groupFilter() && this.queryFilter(item))

		this.listStateSubscription?.end(true)
		this.listStateSubscription = listModel.stateStream.map((state) => {
			this.onSelectionChanged(onlySingleSelection(state))
			m.redraw()
		})

		return listModel
	}

	private readonly onSelectionChanged = memoized((item: sysTypeRefs.GroupInfo | null) => {
		if (item) {
			const newSelectionModel = new GroupDetailsModel(item, locator.entityClient, m.redraw)
			const detailsViewer = item == null ? null : new GroupDetailsView(newSelectionModel)
			this.updateDetailsViewer(detailsViewer)
		}
	})

	private queryFilter(gi: sysTypeRefs.GroupInfo) {
		const lowercaseSearch = this.searchQuery.toLowerCase()
		return gi.name.toLowerCase().includes(lowercaseSearch) || (!!gi.mailAddress && gi.mailAddress?.toLowerCase().includes(lowercaseSearch))
	}

	private groupFilter = () => {
		return locator.logins.getUserController().isGlobalAdmin()
	}

	private updateQuery(query: string) {
		this.searchQuery = query
		this.listModel.reapplyFilter()
	}
}

export class GroupRow implements VirtualRow<sysTypeRefs.GroupInfo> {
	top: number = 0
	domElement: HTMLElement | null = null // set from List
	entity: sysTypeRefs.GroupInfo | null = null
	private nameDom!: HTMLElement
	private addressDom!: HTMLElement
	private deletedIconDom!: HTMLElement
	private localAdminIconDom!: HTMLElement
	private mailIconDom!: HTMLElement
	private selectionUpdater!: SelectableRowSelectedSetter

	constructor() {}

	update(groupInfo: sysTypeRefs.GroupInfo, selected: boolean): void {
		this.entity = groupInfo

		this.selectionUpdater(selected, false)

		this.nameDom.textContent = groupInfo.name
		this.addressDom.textContent = groupInfo.mailAddress ?? ""
		setVisibility(this.deletedIconDom, groupInfo.deleted != null)

		// mail group or local admin group
		if (groupInfo.mailAddress) {
			this.localAdminIconDom.style.display = "none"
			this.mailIconDom.style.display = ""
		} else {
			this.localAdminIconDom.style.display = ""
			this.mailIconDom.style.display = "none"
		}
	}

	/**
	 * Only the structure is managed by mithril. We set all contents on our own (see update) in order to avoid the vdom overhead (not negligible on mobiles)
	 */
	render(): Children {
		return m(
			SelectableRowContainer,
			{
				class: "pt-12 pb-12 pl-12 pr-12",
				onSelectedChangeRef: (updater) => (this.selectionUpdater = updater),
			},
			m(".flex.col.flex-grow", [
				m(".badge-line-height", [
					m("", {
						oncreate: (vnode) => (this.nameDom = vnode.dom as HTMLElement),
					}),
				]),
				m(".flex-space-between.mt-4", [
					m(".smaller", {
						oncreate: (vnode) => (this.addressDom = vnode.dom as HTMLElement),
					}),
					m(".icons.flex", [
						m(Icon, {
							icon: Icons.TrashFilled,
							oncreate: (vnode) => (this.deletedIconDom = vnode.dom as HTMLElement),
							class: "svg-list-accent-fg",
							style: {
								display: "none",
							},
						}),
						m(Icon, {
							icon: Icons.GearWheelFilled,
							oncreate: (vnode) => (this.localAdminIconDom = vnode.dom as HTMLElement),
							class: "svg-list-accent-fg",
							style: {
								display: "none",
							},
						}),
						m(Icon, {
							icon: Icons.MailFilled,
							oncreate: (vnode) => (this.mailIconDom = vnode.dom as HTMLElement),
							class: "svg-list-accent-fg",
							style: {
								display: "none",
							},
						}),
					]),
				]),
			]),
		)
	}
}
