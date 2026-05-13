import { WindowSizeListener } from "./utils/WindowUtils"

export interface IWindowFacade {
	addResizeListener(listener: WindowSizeListener): void

	removeResizeListener(resizeListener: WindowSizeListener): void

	removeHistoryEventListener(handleHistoryEvent: () => boolean): void

	addHistoryEventListener(handleHistoryEvent: () => boolean): void

	addWindowCloseListener(listener: () => unknown): (...args: Array<any>) => any
}
