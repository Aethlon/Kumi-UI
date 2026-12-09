import type * as React from "react"

/** Billing period shared by every plan price in a {@link PricingBlock}. */
export type PricingPeriod = "monthly" | "yearly"

/** One feature row. A bare string is always included; use the object form
 *  with `included: false` to render a muted, excluded row. */
export type PricingPlanFeature =
  | string
  | {
      label: string
      included?: boolean
    }

/** A single pricing column. Prices are per-month amounts: `monthlyPrice` is
 *  billed monthly, `yearlyPrice` is the monthly equivalent billed annually. */
export interface PricingPlan {
  /** Stable identifier, also used for selection state. */
  id: string
  /** Plan name, e.g. "Pro". */
  name: string
  /** Optional one-line positioning copy under the name. */
  description?: string
  /** Per-month price when billed monthly. */
  monthlyPrice: number
  /** Per-month price when billed yearly (shown as the monthly equivalent). */
  yearlyPrice: number
  /** Currency symbol/code prefix for this plan. Defaults to the block currency. */
  currency?: string
  /** CTA label. Defaults to `Choose <name>`. */
  ctaLabel?: string
  /** Feature list rendered with check icons (minus icons when excluded). */
  features: PricingPlanFeature[]
  /** Renders the brand hairline ring and, unless `badge` is set, a
   *  "Most popular" badge. */
  highlighted?: boolean
  /** Custom badge label for the highlighted plan, e.g. "Most popular". */
  badge?: string
  /** Disables the plan CTA. */
  disabled?: boolean
}

export interface PricingBlockProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "defaultValue"> {
  /** Section heading. Rendered at display weight (`font-semibold`). */
  title?: React.ReactNode
  /** Supporting copy under the heading. */
  description?: React.ReactNode
  /** Plans to render in columns. Defaults to a Starter / Pro / Team set. */
  plans?: PricingPlan[]
  /** Controlled billing period. */
  period?: PricingPeriod
  /** Initial billing period when uncontrolled. Defaults to `"monthly"`. */
  defaultPeriod?: PricingPeriod
  /** Called when the billing-period switch changes. */
  onPeriodChange?: (period: PricingPeriod) => void
  /** Controlled selected plan id (set when a plan CTA is activated). */
  selectedPlanId?: string
  /** Initial selected plan when uncontrolled. Defaults to the highlighted plan. */
  defaultSelectedPlanId?: string
  /** Called when a plan CTA is activated. */
  onPlanSelect?: (planId: string, plan: PricingPlan) => void
  /** Left toggle label. Defaults to `"Monthly"`. */
  monthlyLabel?: string
  /** Right toggle label. Defaults to `"Yearly"`. */
  yearlyLabel?: string
  /** Optional dotmatrix badge next to the yearly label, e.g. `"Save 20%"`. */
  yearlySavingsLabel?: string
  /** Default currency prefix for plans without their own. Defaults to `"$"`. */
  currency?: string
  /** Hides the billing-period toggle (period then stays at its current value). */
  showPeriodToggle?: boolean
  /** Footer content rendered below the plan grid, e.g. a money-back note. */
  children?: React.ReactNode
}
