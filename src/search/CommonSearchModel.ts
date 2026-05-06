import Stream from "mithril/stream"
import type { SearchRestriction, SearchResult } from "@tutao/worker-search"
import { SearchQuery } from "@tutao/main"
import { ProgressTracker } from "@tutao/main"

export interface CommonSearchModel {
	result: Stream<SearchResult | null>
	lastQueryString: Stream<string | null>
	cancelSignal: Stream<boolean>

	search(searchQuery: SearchQuery, progressTracker: ProgressTracker): Promise<SearchResult | void>

	isNewSearch(query: string, restriction: SearchRestriction): boolean

	sendCancelSignal(): void
}
