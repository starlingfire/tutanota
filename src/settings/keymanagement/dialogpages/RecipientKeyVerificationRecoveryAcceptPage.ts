import m, { Component, Vnode } from "mithril"
import { lang } from "@tutao/main"
import { TitleSection } from "@tutao/main"
import { Icons } from "@tutao/gui-base"
import { theme } from "@tutao/main"
import { ExternalLink } from "@tutao/gui-base"
import { Card } from "@tutao/gui-base"
import { PrimaryButton } from "@tutao/gui-base"

type VerificationErrorAcceptPageAttrs = {
	contactMailAddress: string
	goToUnverifiedRecipientsPage?: () => void
}

export class RecipientKeyVerificationRecoveryAcceptPage implements Component<VerificationErrorAcceptPageAttrs> {
	view(vnode: Vnode<VerificationErrorAcceptPageAttrs>) {
		const title = lang.get("keyVerificationErrorAccept_title")
		let contactUpdatedText = lang.get("keyVerificationErrorContactUpdated_msg", { "{mailAddress}": vnode.attrs.contactMailAddress })
		const contactMailAddress = vnode.attrs.contactMailAddress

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
			vnode.attrs.goToUnverifiedRecipientsPage
				? m(PrimaryButton, {
						label: "continue_action",
						onclick: async () => {
							vnode.attrs.goToUnverifiedRecipientsPage?.()
						},
					})
				: null,
		])
	}
}
