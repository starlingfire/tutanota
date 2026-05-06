import m, { Children, ClassComponent, Vnode } from "mithril"
import type { SearchBarAttrs } from "../search/SearchBar"
import { LazyLoaded } from "@tutao/utils"
import { CalendarSearchBar } from "../search/calendar/CalendarSearchBar"

/**
 * Lazy wrapper around SearchBar which unfortunately resides in the search chunk right now and cannot be imported from some files.
 *
 * Ideally this would be a generic component but it's not simple to implement.
 */
export class LazyCalendarSearchBar implements ClassComponent<SearchBarAttrs> {
	private static searchBar: LazyLoaded<CalendarSearchBar> = new LazyLoaded(async () => {
		const { calendarSearchBar } = await import("../search/index")
		m.redraw()
		return calendarSearchBar
	})

	oninit(vnode: Vnode<SearchBarAttrs, this>): any {
		LazyCalendarSearchBar.searchBar.load()
	}

	view(vnode: Vnode<SearchBarAttrs, this>): Children | void | null {
		const searchBar = LazyCalendarSearchBar.searchBar.getSync()
		if (searchBar) {
			return m(searchBar, vnode.attrs)
		} else {
			return null
		}
	}
}

export const lazyCalendarSearchBar = new LazyCalendarSearchBar()
