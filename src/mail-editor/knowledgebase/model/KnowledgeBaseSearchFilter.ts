import { tutanotaTypeRefs } from "@tutao/typerefs"
import { search } from "@tutao/common"

export function knowledgeBaseSearch(
	input: string,
	allEntries: ReadonlyArray<tutanotaTypeRefs.KnowledgeBaseEntry>,
): ReadonlyArray<tutanotaTypeRefs.KnowledgeBaseEntry> {
	return search(input, allEntries, ["title", "description", "keywords.keyword"], false)
}
