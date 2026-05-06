import m, { Children, Component, Vnode } from "mithril"
import { lang } from "@tutao/main"
import { KeyVerificationModel } from "../KeyVerificationModel"
import { TitleSection } from "@tutao/main"
import { FingerprintRow } from "../FingerprintRow"
import { Icons } from "@tutao/gui-base"
import { theme } from "@tutao/main"

export class VerificationResultPage implements Component<VerificationResultPageAttrs> {
	view(vnode: Vnode<VerificationResultPageAttrs>): Children {
		const { model } = vnode.attrs

		const publicIdentity = model.getPublicIdentity()

		return m(
			"section.flex.flex-column.mt-16",
			m(TitleSection, {
				title: lang.get("keyManagement.contactVerificationConfirmationTitle_label"),
				subTitle: lang.get("keyManagement.contactVerificationConfirmation_label"),
				icon: Icons.SuccessOutline,
				iconOptions: { color: theme.success },
			}),
			m(".mb-16"),
			publicIdentity === null
				? null
				: m(FingerprintRow, {
						publicKeyFingerprint: publicIdentity.fingerprint,
						publicKeyVersion: publicIdentity.trustDbEntry.publicIdentityKey.version,
						publicKeyType: publicIdentity.trustDbEntry.publicIdentityKey.object.type,
						mailAddress: publicIdentity.mailAddress,
					}),
		)
	}
}

type VerificationResultPageAttrs = {
	model: KeyVerificationModel
	close: () => void
}
