import * as React from "react"

import {
  PricingBlock,
  type PricingPeriod,
  type PricingPlan,
} from "@kumi/ui/pricing-block"

const PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For personal projects and first launches.",
    monthlyPrice: 12,
    yearlyPrice: 9,
    ctaLabel: "Choose Starter",
    features: [
      "3 projects",
      "Community support",
      "1 GB storage",
      "Core analytics",
      { label: "Custom domains", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For growing teams shipping every week.",
    monthlyPrice: 29,
    yearlyPrice: 23,
    ctaLabel: "Choose Pro",
    highlighted: true,
    badge: "Most popular",
    features: [
      "Unlimited projects",
      "Priority support",
      "100 GB storage",
      "Advanced analytics",
      "Custom domains",
    ],
  },
  {
    id: "team",
    name: "Team",
    description: "For organisations with governance needs.",
    monthlyPrice: 59,
    yearlyPrice: 47,
    ctaLabel: "Choose Team",
    features: [
      "Unlimited projects",
      "Dedicated manager",
      "Unlimited storage",
      "SSO & audit log",
      "Custom domains",
    ],
  },
]

export default function PricingBlockExample() {
  const [period, setPeriod] = React.useState<PricingPeriod>("monthly")
  const [selectedPlanId, setSelectedPlanId] = React.useState("pro")

  const selectedPlan = PLANS.find((plan) => plan.id === selectedPlanId)

  return (
    <div className="w-full max-w-4xl">
      <PricingBlock
        plans={PLANS}
        title="Pricing that scales with your workspace"
        description="Start small, upgrade when the work does. Yearly prices are the monthly equivalent, billed once a year."
        period={period}
        onPeriodChange={setPeriod}
        selectedPlanId={selectedPlanId}
        onPlanSelect={(planId) => setSelectedPlanId(planId)}
        yearlySavingsLabel="Save 20%"
      >
        14-day money-back guarantee · Cancel anytime
      </PricingBlock>
      <p
        aria-live="polite"
        className="mt-4 text-center font-dotmatrix text-xs text-muted-foreground"
      >
        SELECTED · {(selectedPlan?.name ?? "None").toUpperCase()} ·{" "}
        {period.toUpperCase()}
      </p>
    </div>
  )
}
