import Stream from "mithril/stream"
import type { SearchRestriction, SearchResult } from "../worker-search/SearchTypes"
import { SearchQuery } from "../main/calendar/search/model/CalendarSearchModel"
import { ProgressTracker } from "../main/ProgressTracker"

export interface CommonSearchModel {
	result: Stream<SearchResult | null>
	lastQueryString: Stream<string | null>
	cancelSignal: Stream<boolean>

	search(searchQuery: SearchQuery, progressTracker: ProgressTracker): Promise<SearchResult | void>

	isNewSearch(query: string, restriction: SearchRestriction): boolean

	sendCancelSignal(): void
}
