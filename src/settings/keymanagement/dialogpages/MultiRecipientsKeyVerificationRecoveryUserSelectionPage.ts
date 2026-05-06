import m, { Component, Vnode } from "mithril"
import { lang, Translation } from "@tutao/main"
import { RecipientKeyVerificationRecoveryModel } from "@tutao/main"
import { RadioSelector, type RadioSelectorAttrs } from "@tutao/gui-base"
import { ResolvableRecipient } from "@tutao/main"
import { PrimaryButton } from "@tutao/gui-base"
import { ExternalLink } from "@tutao/gui-base"
import { Card } from "@tutao/gui-base"
import { TitleSection } from "@tutao/main"
import { Icons } from "@tutao/gui-base"
import { theme } from "@tutao/main"
import { type RadioSelectorOption } from "@tutao/gui-base"
import { IdentityKeySourceOfTrust } from "@tutao/app-env"

type VerificationErrorUserSelectionPageAttrs = {
	model: RecipientKeyVerificationRecoveryModel
	sourceOfTrust: IdentityKeySourceOfTrust
	goToInfoPage: () => void
}

export class MultiRecipientsKeyVerificationRecoveryUserSelectionPage implements Component<VerificationErrorUserSelectionPageAttrs> {
	view(vnode: Vnode<VerificationErrorUserSelectionPageAttrs>): Vnode<any, any> {
		if (vnode.attrs.model.hasRecipients()) {
			return this.viewRecoveryOptions(vnode)
		} else {
			return this.viewRecoveryConfirmation(vnode)
		}
	}

	viewRecoveryOptions(vnode: Vnode<VerificationErrorUserSelectionPageAttrs>): Vnode<any, any> {
		const title = lang.get("keyManagement.reverifyRecipients_title")

		const selectableRecipients = this.makeRecipientOptions(vnode.attrs.model.getUnverifiedRecipients())

		return m(".pt-16.pb-16.flex.col.gap-16", [
			m(TitleSection, {
				title,
				subTitle: "",
				icon: Icons.BrokenShieldFilled,
				iconOptions: { color: theme.error },
			}),
			m(
				Card,
				m(".plr-12.flex.flex-column.gap-16.pt-8.pb-8", [
					lang.get("keyManagement.mailRecipientsVerificationMismatchError_msg"),
					m(
						".mb",
						m(RadioSelector, {
							groupName: "credentialsEncryptionMode_label",
							options: selectableRecipients,
							selectedOption: vnode.attrs.model.getCurrentRecipientAddress(),
							onOptionSelected: (address: string) => {
								vnode.attrs.model.setCurrentRecipientFromAddress(address)
							},
						} satisfies RadioSelectorAttrs<string>),
					),
					m(ExternalLink, {
						isCompanySite: true,
						text: lang.get("keyVerificationLearnMoreAboutContactVerificationLink_msg"),
						href: "https://tuta.com/encryption",
					}),
				]),
			),
			m(PrimaryButton, {
				label: "keyManagement.reverifyRecipient_action",
				onclick: async () => {
					vnode.attrs.goToInfoPage()
				},
			}),
		])
	}

	viewRecoveryConfirmation(vnode: Vnode<VerificationErrorUserSelectionPageAttrs>): Vnode<any, any> {
		const title = lang.get("keyManagement.reverifyRecipientsCompleted_title")
		const message = lang.get("keyManagement.reverifyRecipientsCompleted_msg")

		return m(".pt-16.pb-16.flex.col.gap-16", [
			m(TitleSection, {
				title,
				subTitle: "",
				icon: Icons.SuccessOutline,
				iconOptions: { color: theme.success },
			}),
			m(Card, m(".plr-12.flex.flex-column.gap-16.pt-8.pb-8", [message])),
		])
	}

	private makeRecipientOptions(recipients: ResolvableRecipient[]): Array<RadioSelectorOption<string>> {
		const options: { name: Translation; value: any }[] = []

		for (const recipient of recipients) {
			options.push({
				name: lang.makeTranslation(`translation_${recipient.address}`, recipient.address),
				value: recipient.address,
			})
		}

		return options
	}
}
