import m, { Component, Vnode } from "mithril"
import { lang } from "@tutao/main"
import { SenderKeyVerificationRecoveryModel } from "@tutao/main"
import { TitleSection } from "@tutao/main"
import { Icons } from "@tutao/gui-base"
import { theme } from "@tutao/main"
import { Card } from "@tutao/gui-base"
import { ExternalLink } from "@tutao/gui-base"

type SenderRecoverySuccessPageAttrs = {
	model: SenderKeyVerificationRecoveryModel
}

export class SenderKeyVerificationRecoverySuccessPage implements Component<SenderRecoverySuccessPageAttrs> {
	view(vnode: Vnode<SenderRecoverySuccessPageAttrs>) {
		const title = lang.get("keyVerificationErrorAccept_title")
		let contactUpdatedText = lang.get("keyVerificationErrorContactUpdated_msg", { "{mailAddress}": vnode.attrs.model.getSenderAddress() })

		return m(".pt-16.pb-16.flex.col.gap-16", [
			m(TitleSection, {
				title,
				subTitle: "",
				icon: Icons.SuccessOutline,
				iconOptions: { color: theme.success },
			}),
			m(
				Card,
				m(".plr-12.flex.flex-column.gap-16.pt-8.pb-8", [
					m("", m.trust(contactUpdatedText)),
					m(ExternalLink, {
						isCompanySite: true,
						text: lang.get("keyVerificationLearnMoreAboutContactVerificationLink_msg"),
						href: "https://tuta.com/encryption",
					}),
				]),
			),
		])
	}
}
