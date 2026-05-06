import m from "mithril"
import { px, size } from "@tutao/main"
import { displayOverlay } from "@tutao/gui-base"
import { DefaultAnimationTime } from "@tutao/main"
import { EventController } from "@tutao/main"
import { styles } from "@tutao/main"
import { LayerType } from "../RootView"
import type { Dialog } from "@tutao/gui-base"
import type { SendMailModel } from "@tutao/mail-editor"
import type { MinimizedEditor, SaveStatus } from "@tutao/main"
import { MinimizedMailEditorViewModel } from "@tutao/main"
import { MinimizedEditorOverlay } from "./MinimizedEditorOverlay"
import { assertMainOrNode } from "@tutao/app-env"
import Stream from "mithril/stream"
import { noOp } from "@tutao/utils"

assertMainOrNode()
const MINIMIZED_OVERLAY_WIDTH_WIDE = 350
const MINIMIZED_OVERLAY_WIDTH_SMALL = 220

export function showMinimizedMailEditor(
	dialog: Dialog,
	sendMailModel: SendMailModel,
	viewModel: MinimizedMailEditorViewModel,
	eventController: EventController,
	dispose: () => void,
	saveStatus: Stream<SaveStatus>,
): void {
	let closeOverlayFunction: () => void = noOp // will be assigned with the actual close function when overlay is visible.

	const minimizedEditor = viewModel.minimizeMailEditor(dialog, sendMailModel, dispose, saveStatus, () => closeOverlayFunction())
	// only show overlay once editor is gone
	setTimeout(() => {
		closeOverlayFunction = showMinimizedEditorOverlay(viewModel, minimizedEditor, eventController)
	}, DefaultAnimationTime)
}

function showMinimizedEditorOverlay(viewModel: MinimizedMailEditorViewModel, minimizedEditor: MinimizedEditor, eventController: EventController): () => void {
	return displayOverlay(
		() => getOverlayPosition(),
		{
			view: () =>
				m(MinimizedEditorOverlay, {
					viewModel,
					minimizedEditor,
					eventController,
				}),
		},
		"slide-bottom",
		undefined,
		"minimized-shadow",
	)
}

function getOverlayPosition() {
	return {
		bottom: styles.isUsingBottomNavigation() ? px(size.spacing_12) : px(size.spacing_16),
		// position will change with translateY
		right: styles.isUsingBottomNavigation() ? px(size.spacing_12) : px(size.spacing_24),
		width: px(styles.isSingleColumnLayout() ? MINIMIZED_OVERLAY_WIDTH_SMALL : MINIMIZED_OVERLAY_WIDTH_WIDE),
		zIndex: LayerType.LowPriorityOverlay,
	}
}
