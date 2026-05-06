import { SearchRestriction } from "@tutao/worker-search"
import { getRestriction, getSearchParameters } from "@tutao/main"
import m from "mithril"
import { Router } from "@tutao/main"
import { memoizedWithHiddenArgument } from "@tutao/utils"

export type SearchSelection = {
	selectedId: Id | null
	selectedEventTime?: ReadonlyArray<number>
}

export class SearchRouter {
	constructor(private readonly router: Router) {}

	readonly getRestriction: () => SearchRestriction = memoizedWithHiddenArgument(() => m.route.get(), getRestriction)

	routeTo(query: string, restriction: SearchRestriction, selectionKey: string | null = null): void {
		const { path, params } = getSearchParameters(query, restriction, selectionKey)
		this.router.routeTo(path, params)
	}
}
