import m from "mithril"
import { show as showNotificationOverlay } from "@tutao/gui-base"
import { lang, TranslationKey } from "../misc/LanguageViewModel"
import { assertMainOrNode } from "@tutao/app-env"
import { SearchIndexStateInfo } from "@tutao/worker-search"

assertMainOrNode()

export interface InfoMessage {
	translationKey: TranslationKey
	args: Record<string, any>
}

export class InfoMessageHandler {
	constructor(private readonly handleIndexStateUpdate: (state: SearchIndexStateInfo) => void) {}

	async onInfoMessage(message: InfoMessage): Promise<void> {
		showNotificationOverlay(
			{
				view: () => m("", lang.get(message.translationKey, message.args)),
			},
			{
				label: "close_alt",
			},
			[],
		)
	}

	async onSearchIndexStateUpdate(state: SearchIndexStateInfo): Promise<void> {
		this.handleIndexStateUpdate(state)
	}
}
