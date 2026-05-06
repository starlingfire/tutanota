import m, { Children, Component, Vnode } from "mithril"
import { SignupViewModel } from "../SignupView"
import { Icons } from "@tutao/gui-base"
import { BusinessPlanBox } from "@tutao/settings"
import { PlanConfig } from "@tutao/settings"
import { getApplePriceStr, getPriceStr, shouldShowApplePrices } from "@tutao/settings"
import { getDiscountDetails, getHasCampaign } from "@tutao/settings"
import { PaymentInterval } from "@tutao/settings"
import { px, size } from "@tutao/main"
import { AvailablePlanType, NewPersonalPlans, PlanType } from "@tutao/app-env"
import { SignupFlowUsageTestController } from "@tutao/settings"

type SignupInlinePlanSelectorAttrs = {
	viewModel: SignupViewModel
	onPlanSelected?: () => void
}

export class SignupInlinePlanSelector implements Component<SignupInlinePlanSelectorAttrs> {
	private readonly planConfigs: PlanConfig[] = [
		{
			type: PlanType.Revolutionary,
			tagLine: "mostPopular_label",
			icon: Icons.Revolutionary,
			features: [
				{
					label: "pricing.comparisonStorage_msg",
					icon: Icons.CloudOutline,
					replacementKey: "storage",
				},
				{
					label: "pricing.calendarsPremium_label",
					icon: Icons.CalendarNumberOutline,
				},
				{
					label: "pricing.mailAddressAliasesShort_label",
					icon: Icons.MailOutline,
					replacementKey: "mailAddressAliases",
				},
				{
					label: "pricing.comparisonCustomDomains_msg",
					icon: Icons.GlobeOutline,
					replacementKey: "customDomains",
				},
				{
					label: "pricing.comparisonSupportPremium_msg",
					icon: Icons.SmileyfaceOutline,
				},
			],
		},
		{
			type: PlanType.Legend,
			tagLine: "allYouNeed_label",
			icon: Icons.Legendary,
			features: [
				{
					label: "pricing.comparisonStorage_msg",
					icon: Icons.CloudOutline,
					replacementKey: "storage",
				},
				{
					label: "pricing.calendarsPremium_label",
					icon: Icons.CalendarNumberOutline,
				},
				{
					label: "pricing.mailAddressAliasesShort_label",
					icon: Icons.MailOutline,
					replacementKey: "mailAddressAliases",
				},
				{
					label: "pricing.comparisonCustomDomains_msg",
					icon: Icons.GlobeOutline,
					replacementKey: "customDomains",
				},
				{
					label: "pricing.comparisonSupportPro_msg",
					icon: Icons.SmileyfaceOutline,
				},
			],
		},
		{
			type: PlanType.Free,
			tagLine: "emptyString_msg",
			icon: Icons.Revolutionary,
			features: [
				{
					label: "pricing.comparisonStorage_msg",
					icon: Icons.CloudOutline,
					replacementKey: "storage",
				},
				{
					label: "pricing.comparisonOneCalendar_msg",
					icon: Icons.CalendarNumberOutline,
				},
				{
					label: "pricing.comparisonFaqSupport_msg",
					icon: Icons.SmileyfaceOutline,
				},
			],
		},
	]

	view({ attrs }: Vnode<SignupInlinePlanSelectorAttrs>): Children {
		const { viewModel, onPlanSelected } = attrs
		const priceAndConfigProvider = viewModel.planPrices
		if (!priceAndConfigProvider) return null

		const availablePlans = viewModel.acceptedPlans.filter((plan) => NewPersonalPlans.includes(plan))
		const isApplePrice = shouldShowApplePrices(viewModel.accountingInfo ?? null)
		const discountDetails = getDiscountDetails(isApplePrice, priceAndConfigProvider)
		const isYearly = viewModel.options.paymentInterval() === PaymentInterval.Yearly
		const anyPaidPlanHasCampaign =
			discountDetails && (getHasCampaign(discountDetails[PlanType.Revolutionary], isYearly) || getHasCampaign(discountDetails[PlanType.Legend], isYearly))
		const currentPlan = viewModel.currentPlan ?? undefined

		return m(
			".flex.flex-column.gap-16",
			{
				style: {
					width: "100%",
					"margin-top": anyPaidPlanHasCampaign ? px(size.spacing_32) : 0,
				},
			},
			this.planConfigs.map((planConfig) => {
				const priceInput = {
					priceAndConfigProvider,
					targetPlan: planConfig.type,
					paymentInterval: viewModel.options.paymentInterval(),
				}
				const prices = planConfig.type === PlanType.Free || !isApplePrice ? getPriceStr(priceInput) : getApplePriceStr(priceInput)
				const isSelected = viewModel.targetPlanType === planConfig.type
				const isDisabled = !availablePlans.includes(planConfig.type as AvailablePlanType) || currentPlan === planConfig.type
				const hasCampaign = getHasCampaign(discountDetails?.[planConfig.type], viewModel.options.paymentInterval() === PaymentInterval.Yearly)

				if (SignupFlowUsageTestController.getUsageTestVariantName() === "show_only_active_inline_plans" && isDisabled) return

				return m(
					"",
					m(BusinessPlanBox, {
						planConfig,
						price: prices.priceStr,
						referencePrice: prices.referencePriceStr,
						isSelected,
						isDisabled,
						isCurrentPlan: currentPlan === planConfig.type,
						onclick: (plan) => {
							viewModel.targetPlanType = plan
							viewModel.updatePrice()
							onPlanSelected?.()
						},
						priceAndConfigProvider,
						discountDetail: discountDetails?.[planConfig.type],
						selectedPaymentInterval: viewModel.options.paymentInterval,
						forceMobileLayout: true,
						forceExpanded: true,
						priceHintLabel: "pricing.perMonth_label",
					}),
				)
			}),
		)
	}
}
