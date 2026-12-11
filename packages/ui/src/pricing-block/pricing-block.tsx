import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { CheckIcon, MinusIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { easeSnappy } from "../motion"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import {
  pricingBlockVariants,
  pricingPlanVariants,
  type PricingBlockVariantProps,
} from "./pricing-block.variants"
import type {
  PricingBlockProps,
  PricingPlan,
  PricingPeriod,
} from "./pricing-block.types"

/** Default Starter / Pro / Team plans. `yearlyPrice` is the monthly
 *  equivalent billed yearly, so yearly reads ~20% lower per month. */
const DEFAULT_PRICING_PLANS: PricingPlan[] = [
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

function formatAmount(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

function featureParts(feature: PricingPlan["features"][number]): {
  label: string
  included: boolean
} {
  if (typeof feature === "string") return { label: feature, included: true }
  return { label: feature.label, included: feature.included !== false }
}

function PricingBlock({
  className,
  variant,
  title = "Simple, transparent pricing",
  description = "Pick the plan that fits your workspace. Switch billing period any time.",
  plans = DEFAULT_PRICING_PLANS,
  period: controlledPeriod,
  defaultPeriod = "monthly",
  onPeriodChange,
  selectedPlanId: controlledSelectedPlanId,
  defaultSelectedPlanId,
  onPlanSelect,
  monthlyLabel = "Monthly",
  yearlyLabel = "Yearly",
  yearlySavingsLabel,
  currency = "$",
  showPeriodToggle = true,
  children,
  ...props
}: PricingBlockProps & PricingBlockVariantProps) {
  const reduceMotion = useReducedMotion()
  const headingId = React.useId().replace(/:/g, "")
  const billingNoteId = `${headingId}-billing-note`
  const titleId = `${headingId}-title`

  const [uncontrolledPeriod, setUncontrolledPeriod] =
    React.useState<PricingPeriod>(defaultPeriod)
  const period = controlledPeriod ?? uncontrolledPeriod

  const [uncontrolledSelectedPlanId, setUncontrolledSelectedPlanId] =
    React.useState<string | undefined>(
      () =>
        defaultSelectedPlanId ??
        plans.find((plan) => plan.highlighted)?.id ??
        plans[0]?.id,
    )
  const selectedPlanId = controlledSelectedPlanId ?? uncontrolledSelectedPlanId

  function handlePeriodChange(nextPeriod: PricingPeriod) {
    if (controlledPeriod === undefined) setUncontrolledPeriod(nextPeriod)
    onPeriodChange?.(nextPeriod)
  }

  function handlePlanSelect(plan: PricingPlan) {
    if (controlledSelectedPlanId === undefined) {
      setUncontrolledSelectedPlanId(plan.id)
    }
    onPlanSelect?.(plan.id, plan)
  }

  return (
    <section
      data-slot="pricing-block"
      aria-labelledby={title ? titleId : undefined}
      className={cn(pricingBlockVariants({ variant }), className)}
      {...props}
    >
      {title || description ? (
        <div className="flex flex-col items-center text-center">
          {title ? (
            <h2
              id={titleId}
              className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
            >
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="mt-2 max-w-md text-sm font-normal text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}

      {showPeriodToggle ? (
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span
              className={cn(
                "text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
                period === "monthly" ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {monthlyLabel}
            </span>
            <Switch
              aria-label="Billing period"
              aria-describedby={billingNoteId}
              checked={period === "yearly"}
              onCheckedChange={(checked) =>
                handlePeriodChange(checked ? "yearly" : "monthly")
              }
            />
            <span
              className={cn(
                "text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
                period === "yearly" ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {yearlyLabel}
            </span>
            {yearlySavingsLabel ? (
              <Badge variant="secondary" className="font-dotmatrix text-[0.65rem]">
                {yearlySavingsLabel}
              </Badge>
            ) : null}
          </div>
          <p
            id={billingNoteId}
            aria-live="polite"
            className="font-dotmatrix text-xs text-muted-foreground"
          >
            {period === "yearly" ? "YEARLY BILLING · PER MONTH" : "MONTHLY BILLING"}
          </p>
        </div>
      ) : null}

      {plans.length === 0 ? (
        <p
          data-slot="pricing-block-empty"
          className="mt-6 rounded-lg border border-border/35 bg-muted/30 px-4 py-6 text-center text-sm font-normal text-muted-foreground"
        >
          No plans available.
        </p>
      ) : (
        <div
          data-slot="pricing-grid"
          className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3"
        >
          {plans.map((plan) => {
            const isSelected = selectedPlanId === plan.id
            const price = period === "yearly" ? plan.yearlyPrice : plan.monthlyPrice
            const planCurrency = plan.currency ?? currency
            const badgeLabel =
              plan.badge ?? (plan.highlighted ? "Most popular" : undefined)
            const formattedPrice = `${planCurrency}${formatAmount(price)}`

            return (
              <article
                key={plan.id}
                data-slot="pricing-plan"
                data-plan-id={plan.id}
                data-highlighted={plan.highlighted || undefined}
                data-selected={isSelected || undefined}
                aria-label={plan.name}
                className={cn(
                  pricingPlanVariants({
                    highlighted: !!plan.highlighted,
                    selected: isSelected,
                    disabled: !!plan.disabled,
                  }),
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-normal text-foreground">
                    {plan.name}
                  </h3>
                  {badgeLabel ? (
                    <Badge
                      variant="secondary"
                      className="border-brand/35 bg-brand font-dotmatrix text-[0.65rem] text-brand-foreground"
                    >
                      {badgeLabel}
                    </Badge>
                  ) : null}
                </div>

                {plan.description ? (
                  <p className="mt-1 text-sm font-normal text-muted-foreground">
                    {plan.description}
                  </p>
                ) : null}

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-dotmatrix text-4xl font-medium tracking-tight text-foreground">
                    {reduceMotion ? (
                      <span>{formattedPrice}</span>
                    ) : (
                      <motion.span
                        key={period}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={easeSnappy}
                        className="inline-block"
                      >
                        {formattedPrice}
                      </motion.span>
                    )}
                  </span>
                  <span className="text-sm font-normal text-muted-foreground">
                    / mo
                  </span>
                </div>
                <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">
                  {period === "yearly"
                    ? `BILLED YEARLY · ${planCurrency}${formatAmount(price * 12)} / YEAR`
                    : "BILLED MONTHLY"}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {plan.features.map((feature) => {
                    const { label, included } = featureParts(feature)
                    return (
                      <li
                        key={label}
                        className="flex items-start gap-2 text-sm font-normal"
                      >
                        {included ? (
                          <CheckIcon
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-rx-emerald"
                          />
                        ) : (
                          <MinusIcon
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                          />
                        )}
                        <span
                          className={
                            included ? "text-foreground" : "text-muted-foreground"
                          }
                        >
                          {label}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-auto pt-6">
                  <Button
                    type="button"
                    className="w-full"
                    variant={plan.highlighted || isSelected ? "default" : "secondary"}
                    disabled={plan.disabled}
                    aria-pressed={isSelected}
                    onClick={() => handlePlanSelect(plan)}
                  >
                    {plan.ctaLabel ?? `Choose ${plan.name}`}
                  </Button>
                  <p
                    aria-hidden="true"
                    className={cn(
                      "mt-2 h-4 text-center font-dotmatrix text-[0.65rem] text-muted-foreground",
                      isSelected && "s02-pop-in motion-reduce:animate-none",
                    )}
                  >
                    {isSelected ? "SELECTED PLAN" : ""}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {children ? (
        <div className="mt-5 text-center text-sm font-normal text-muted-foreground">
          {children}
        </div>
      ) : null}
    </section>
  )
}

export { PricingBlock }
