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

const STEPS: { period: PricingPeriod; planId: string }[] = [
  { period: "monthly", planId: "starter" },
  { period: "monthly", planId: "pro" },
  { period: "yearly", planId: "pro" },
  { period: "yearly", planId: "team" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living example: a deterministic tour of plan and billing period every
   2.6s so the price tween and selection ring show themselves. It pauses
   on hover/focus and hands over permanently on the first interaction. */
export default function PricingBlockExample() {
  const [period, setPeriod] = React.useState<PricingPeriod>("monthly")
  const [selectedPlanId, setSelectedPlanId] = React.useState("pro")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    let step = 2
    const timer = window.setInterval(() => {
      const next = STEPS[step % STEPS.length]
      step += 1
      if (!next) return
      setPeriod(next.period)
      setSelectedPlanId(next.planId)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  const selectedPlan = PLANS.find((plan) => plan.id === selectedPlanId)

  return (
    <div
      className="w-full max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <PricingBlock
        plans={PLANS}
        title="Pricing that scales with your workspace"
        description="Start small, upgrade when the work does. Yearly prices are the monthly equivalent, billed once a year."
        period={period}
        onPeriodChange={(next) => {
          setStopped(true)
          setPeriod(next)
        }}
        selectedPlanId={selectedPlanId}
        onPlanSelect={(planId) => {
          setStopped(true)
          setSelectedPlanId(planId)
        }}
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
