import { PermissionError } from "@tutao/common-min"
import { ContactSuggestion, MobileContactsFacade } from "@tutao/native-bridge/common"
import { ContactSuggestionProvider } from "@tutao/main"

export class MobileContactSuggestionProvider implements ContactSuggestionProvider {
	private gotPermissionError: boolean = false

	constructor(private readonly mobileContactsFacade: MobileContactsFacade) {}

	async getContactSuggestions(query: string): Promise<readonly ContactSuggestion[]> {
		if (this.gotPermissionError) {
			return []
		}
		try {
			return await this.mobileContactsFacade.findSuggestions(query)
		} catch (e) {
			if (e instanceof PermissionError) {
				this.gotPermissionError = true
				return []
			} else {
				throw e
			}
		}
	}
}
