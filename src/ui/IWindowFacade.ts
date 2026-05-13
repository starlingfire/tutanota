import { WindowSizeListener } from "./utils/WindowUtils"

export interface IWindowFacade {
	addResizeListener(listener: WindowSizeListener): void
}
