import m, { Children, Component, Vnode } from "mithril"
import { assertMainOrNode, FULL_INDEXED_TIMESTAMP } from "@tutao/app-env"
import { downcast, YEAR_IN_MILLIS } from "@tutao/utils"
import { isSameTypeRef, tutanotaTypeRefs, TypeRef } from "@tutao/typerefs"
import { MailRow } from "@tutao/mail-view"
import { ListElementListModel } from "@tutao/main"
import { List, ListAttrs, ListLoadingState, MultiselectMode, RenderConfig } from "@tutao/gui-base"
import { component_size, px, size } from "@tutao/main"
import { KindaContactRow } from "@tutao/contacts"
import { SearchableTypes } from "./SearchViewModel.js"
import { ColumnEmptyMessageBox } from "@tutao/gui-base"
import { theme } from "@tutao/main"
import { VirtualRow } from "@tutao/gui-base"
import { styles } from "@tutao/main"
import { KindaCalendarRow } from "@tutao/date-gui"
import type { SearchToken } from "@tutao/common"
import { shouldAlwaysShowMultiselectCheckbox } from "@tutao/main"
import { ListColumnWrapper } from "@tutao/main"
import { CalendarInfoBase } from "@tutao/date-gui"
import { Icons } from "@tutao/gui-base"
import { IndexingErrorReason, SearchIndexStateInfo } from "@tutao/worker-search"
import Stream from "mithril/stream"
import { lang } from "@tutao/main"
import { Button, ButtonType } from "@tutao/gui-base"
import { mailLocator } from "@tutao/main"
import { CircleLoadingBar } from "@tutao/main"
import { formatDate } from "@tutao/main"

assertMainOrNode()

export class SearchResultListEntry {
	constructor(readonly entry: SearchableTypes) {}

	get _id(): IdTuple {
		return this.entry._id
	}
}

export interface SearchListViewAttrs {
	listModel: ListElementListModel<SearchResultListEntry>
	onSingleSelection: (item: SearchResultListEntry) => unknown
	currentType: TypeRef<tutanotaTypeRefs.Mail | tutanotaTypeRefs.Contact | tutanotaTypeRefs.CalendarEvent>
	isFreeAccount: boolean
	cancelCallback: () => unknown | null
	getLabelsForMail: (mail: tutanotaTypeRefs.Mail) => tutanotaTypeRefs.MailSet[]
	highlightedStrings: readonly SearchToken[]
	availableCalendars: ReadonlyArray<CalendarInfoBase>
	indexStateStream: Stream<SearchIndexStateInfo>
	currentStartDate: Date | null
	extendSearchResult: (extendDate: Date) => unknown
}

export class SearchListView implements Component<SearchListViewAttrs> {
	private attrs: SearchListViewAttrs
	private indexStateStream: Stream<unknown> | null = null

	private get listModel(): ListElementListModel<SearchResultListEntry> {
		return this.attrs.listModel
	}

	constructor({ attrs }: Vnode<SearchListViewAttrs>) {
		this.attrs = attrs
	}

	oncreate({ attrs: { indexStateStream } }: Vnode<SearchListViewAttrs>) {
		this.indexStateStream = indexStateStream.map(() => m.redraw())
	}

	onremove() {
		this.indexStateStream?.end(true)
	}

	view({ attrs }: Vnode<SearchListViewAttrs>): Children {
		this.attrs = attrs
		const { icon, renderConfig } = this.getRenderItems(attrs.currentType)

		return m(
			ListColumnWrapper,
			{ headerContent: null, class: styles.isSingleColumnLayout() ? undefined : "column-resize-margin" },
			attrs.listModel.isEmptyAndDone()
				? m(ColumnEmptyMessageBox, {
						icon,
						message: "searchNoResults_msg",
						color: theme.on_surface_variant,
					})
				: m(List, {
						state: attrs.listModel.state,
						renderConfig,
						onLoadMore: () => {
							this.listModel.loadMore()
						},
						onRetryLoading: () => {
							this.listModel.retryLoading()
						},
						onSingleSelection: (item: SearchResultListEntry) => {
							this.listModel.onSingleSelection(item)
							attrs.onSingleSelection(item)
						},
						onSingleTogglingMultiselection: (item: SearchResultListEntry) => {
							this.listModel.onSingleInclusiveSelection(item, styles.isSingleColumnLayout())
						},
						onRangeSelectionTowards: (item: SearchResultListEntry) => {
							this.listModel.selectRangeTowards(item)
						},
						onStopLoading: () => {
							if (attrs.cancelCallback != null) {
								attrs.cancelCallback()
							}

							this.listModel.stopLoading()
						},
						renderEndOfListMessage: this.endOfListRender(attrs),
					} satisfies ListAttrs<SearchResultListEntry, SearchResultListRow>),
		)
	}

	private endOfListRender(attrs: SearchListViewAttrs): Children {
		if (!isSameTypeRef(attrs.currentType, tutanotaTypeRefs.MailTypeRef)) {
			// We only want to show these messages in mail search for now, though this may change in the future
			return null
		}

		const sixMonthsBeforeStartDate = attrs.currentStartDate ? new Date(attrs.currentStartDate.getTime() - YEAR_IN_MILLIS / 2) : null
		const failedIndexingUpTo = attrs.indexStateStream().failedIndexingUpTo
		let innerChildren: Children
		if (failedIndexingUpTo != null) {
			const errorMessageKey = attrs.indexStateStream().error === IndexingErrorReason.ConnectionLost ? "indexingFailedConnection_error" : "indexing_error"
			innerChildren = [
				m(".pl-12", lang.getTranslationText(errorMessageKey)),
				m(Button, {
					label: "retry_action",
					click: () => mailLocator.indexerFacade.extendMailIndex(failedIndexingUpTo),
					type: ButtonType.Secondary,
				}),
			]
		} else if (
			attrs.indexStateStream().progress !== 0 &&
			(attrs.currentStartDate == null || attrs.currentStartDate.getTime() < attrs.indexStateStream().currentMailIndexTimestamp)
		) {
			// we show progress only when currentStartDate is outside index range to indicate that more results might still show
			const percentage = Math.trunc(attrs.indexStateStream().progress)
			innerChildren = [
				m(CircleLoadingBar, { percentage, backgroundColor: theme.surface_container }),
				m(".pl-4.pr-32", lang.getTranslationText("indexingEmails_msg")),
				m(Button, {
					label: "cancel_action",
					type: ButtonType.Primary,
					click: () => {
						mailLocator.indexerFacade.cancelMailIndexing()
					},
				}),
			]
		} else if (
			attrs.listModel.state.loadingStatus === ListLoadingState.Done &&
			attrs.indexStateStream().currentMailIndexTimestamp !== FULL_INDEXED_TIMESTAMP &&
			sixMonthsBeforeStartDate &&
			sixMonthsBeforeStartDate.getTime() < attrs.indexStateStream().currentMailIndexTimestamp
		) {
			// If the list is in Loading or ConnectionLost, the list has a default message that should be displayed
			innerChildren = m(
				"",
				{
					onclick: () => {
						this.attrs.extendSearchResult(sixMonthsBeforeStartDate)
					},
				},
				[
					m(".flex-center.content-accent-fg.b", lang.getTranslationText("showMore_action")),
					m(
						".bottom.small",
						lang.getTranslation("searchUntil_msg", {
							"{1}": formatDate(sixMonthsBeforeStartDate),
						}).text,
					),
				],
			)
		} else {
			return null
		}

		return m(
			".flex-center.items-center",
			{
				style: {
					height: px(component_size.list_row_height),
					width: "100%",
					position: "absolute",
					gap: px(size.spacing_4),
				},
				"data-testid": "search-list-end-custom-message",
			},
			innerChildren,
		)
	}

	private getRenderItems(type: TypeRef<tutanotaTypeRefs.Mail | tutanotaTypeRefs.Contact | tutanotaTypeRefs.CalendarEvent>): {
		icon: Icons
		renderConfig: RenderConfig<SearchResultListEntry, SearchResultListRow>
	} {
		if (isSameTypeRef(type, tutanotaTypeRefs.ContactTypeRef)) {
			return {
				icon: Icons.PeopleFilled,
				renderConfig: this.contactRenderConfig,
			}
		} else if (isSameTypeRef(type, tutanotaTypeRefs.CalendarEventTypeRef)) {
			return {
				icon: Icons.CalendarFilled,
				renderConfig: this.calendarRenderConfig,
			}
		} else {
			return {
				icon: Icons.MailFilled,
				renderConfig: this.mailRenderConfig,
			}
		}
	}

	private readonly calendarRenderConfig: RenderConfig<SearchResultListEntry, SearchResultListRow> = {
		itemHeight: component_size.list_row_height,
		multiselectionAllowed: MultiselectMode.Disabled,
		swipe: null,
		createElement: (dom) => {
			const row: SearchResultListRow = new SearchResultListRow(
				new KindaCalendarRow(dom, this.attrs.availableCalendars, () => this.attrs.highlightedStrings),
			)
			m.render(dom, row.render())
			return row
		},
	}

	private readonly mailRenderConfig: RenderConfig<SearchResultListEntry, SearchResultListRow> = {
		itemHeight: component_size.list_row_height,
		multiselectionAllowed: MultiselectMode.Enabled,
		swipe: null,
		createElement: (dom) => {
			const row: SearchResultListRow = new SearchResultListRow(
				new MailRow(
					true,
					(mail) => this.attrs.getLabelsForMail(mail),
					() => row.entity && this.listModel.onSingleExclusiveSelection(row.entity),
					() => this.attrs.highlightedStrings,
				),
			)
			m.render(dom, row.render())
			return row
		},
	}

	private readonly contactRenderConfig: RenderConfig<SearchResultListEntry, SearchResultListRow> = {
		itemHeight: component_size.list_row_height,
		multiselectionAllowed: MultiselectMode.Enabled,
		swipe: null,
		createElement: (dom) => {
			const row: SearchResultListRow = new SearchResultListRow(
				new KindaContactRow(
					dom,
					() => row.entity && this.listModel.onSingleExclusiveSelection(row.entity),
					() => shouldAlwaysShowMultiselectCheckbox(),
					() => this.attrs.highlightedStrings,
				),
			)
			m.render(dom, row.render())
			return row
		},
	}
}

export class SearchResultListRow implements VirtualRow<SearchResultListEntry> {
	top: number

	// this is our own entry which we need for some reason (probably easier to deal with than a lot of sum type entries)
	private _entity: SearchResultListEntry | null = null
	get entity(): SearchResultListEntry | null {
		return this._entity
	}

	private _delegate: MailRow | KindaContactRow | KindaCalendarRow

	constructor(delegate: MailRow | KindaContactRow | KindaCalendarRow) {
		this._delegate = delegate
		this.top = 0
	}

	update(entry: SearchResultListEntry, selected: boolean, isInMultiSelect: boolean): void {
		this._entity = entry

		this._delegate.update(downcast(entry.entry), selected, isInMultiSelect)
	}

	render(): Children {
		return this._delegate.render()
	}
}
