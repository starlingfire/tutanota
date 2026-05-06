import type { Children, Vnode } from "mithril"
import m from "mithril"
import { DialogHeaderBar, DialogHeaderBarAttrs } from "@tutao/gui-base"
import type { WebauthnNativeBridge } from "@tutao/native-main"
import { SecondFactorImage } from "@tutao/gui-base"
import { progressIcon } from "@tutao/gui-base"
import { lang } from "@tutao/main"
import { ButtonType } from "@tutao/gui-base"
import { BrowserWebauthn } from "@tutao/main"
import { TopLevelView } from "../TopLevelView.js"

/**
 * This is a special view which is not used by the web client
 * directly but is loaded remotely by desktop client in a dialog.
 * See DesktopWebauthnFacade.
 */
export class NativeWebauthnView implements TopLevelView {
	constructor(
		private readonly webauthn: BrowserWebauthn,
		private readonly nativeTransport: WebauthnNativeBridge,
	) {
		this.view = this.view.bind(this)
		this.nativeTransport.init(this.webauthn)
	}

	updateUrl(args: Record<string, any>, requestedPath: string): void {}

	view(vnode: Vnode): Children {
		const headerBarAttrs: DialogHeaderBarAttrs = {
			left: [
				{
					label: "cancel_action",
					click: () => window.close(),
					type: ButtonType.Secondary,
				},
			],
			right: [],
			middle: "u2fSecurityKey_label",
		}

		return m(
			".mt-16.flex.col.flex-center.center",
			{
				style: {
					margin: "0 auto",
				},
			},
			[
				m(".flex.col.justify-center", [
					m(DialogHeaderBar, headerBarAttrs),
					m(".flex-center.mt-8", m("img", { src: SecondFactorImage })),
					m(".mt-16.flex.col", [m(".flex.justify-center", [m(".mr-8", progressIcon()), m("", lang.get("waitingForU2f_msg"))])]),
				]),
			],
		)
	}
}
