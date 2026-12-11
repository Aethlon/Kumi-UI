# Pricing Block

A matte pricing section: heading, a monthly/yearly billing switch, and plan
columns with dotmatrix prices, check-icon feature lists, and a highlighted
plan carrying a brand hairline ring and badge.

## When to use

- Use it for a SaaS pricing section with two billing periods and 2–4 plans.
- Do not use it for a single-plan callout (use a card plus Button) or for
  usage-based metering tables.

## Install

```tsx
import { PricingBlock } from "@kumi/ui/pricing-block"
```

Composes the `Switch`, `Button`, and `Badge` primitives. No extra setup.

## Usage

Uncontrolled — defaults to Starter / Pro / Team and tracks period and
selection itself:

```tsx
<PricingBlock yearlySavingsLabel="Save 20%">
  14-day money-back guarantee · Cancel anytime
</PricingBlock>
```

Pass your own plans. `yearlyPrice` is the per-month equivalent billed
yearly, so the footer line can show the annual total:

```tsx
const plans = [
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 29,
    yearlyPrice: 23,
    highlighted: true, // brand ring + "Most popular" badge
    features: ["Unlimited projects", "Priority support"],
  },
]

<PricingBlock plans={plans} />
```

Controlled period and selection:

```tsx
const [period, setPeriod] = useState("monthly")
const [selectedPlanId, setSelectedPlanId] = useState("pro")

<PricingBlock
  period={period}
  onPeriodChange={setPeriod}
  selectedPlanId={selectedPlanId}
  onPlanSelect={(planId) => setSelectedPlanId(planId)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | `"Simple, transparent pricing"` | Section heading |
| `description` | `ReactNode` | supporting copy | Copy under the heading |
| `plans` | `PricingPlan[]` | Starter / Pro / Team | Plan columns |
| `period` / `defaultPeriod` | `"monthly" \| "yearly"` | `"monthly"` | Controlled / initial billing period |
| `onPeriodChange` | `(period) => void` | — | Called when the switch flips |
| `selectedPlanId` / `defaultSelectedPlanId` | `string` | highlighted plan | Controlled / initial selection |
| `onPlanSelect` | `(planId, plan) => void` | — | Called when a plan CTA is activated |
| `monthlyLabel` / `yearlyLabel` | `string` | `"Monthly"` / `"Yearly"` | Toggle labels |
| `yearlySavingsLabel` | `string` | — | Dotmatrix badge beside Yearly, e.g. `"Save 20%"` |
| `currency` | `string` | `"$"` | Default currency prefix (per-plan override exists) |
| `showPeriodToggle` | `boolean` | `true` | Hide the billing switch |
| `variant` | `"default" \| "panel"` | `"default"` | Bare section or matte panel chrome |
| `children` | `ReactNode` | — | Footer note below the grid |

`PricingPlan`: `id`, `name`, `description?`, `monthlyPrice`, `yearlyPrice`,
`currency?`, `ctaLabel?`, `features`, `highlighted?`, `badge?`, `disabled?`.
Features are strings or `{ label, included? }` objects (excluded rows render
a muted minus icon).

## Behaviour & accessibility

- The switch is a real `Switch` (`role="switch"`, name "Billing period");
  Space/Enter toggle it. Prices swap immediately, cross-faded with an eased
  `--ease-snappy` tween that collapses under `prefers-reduced-motion`.
- The billing note is `aria-live="polite"`, so period changes are announced.
- Plan CTAs are buttons with `aria-pressed` reflecting the selected plan;
  the selected card also carries the `SELECTED PLAN` dotmatrix marker.
- Focus rings come from the composed primitives and the card's
  `focus-within` ring. Layout stacks to one column on narrow (390px) screens
  and expands to three columns from `md`.
- Works in dark and light via semantic tokens only.

## Do / don't

- Do keep `yearlyPrice` as a monthly equivalent and say so in copy.
- Do highlight at most one plan; extra highlights dilute the signal.
- Don't put prices in the feature list — they belong in the dotmatrix slot.
- Don't use `font-bold` or palette colours inside plan copy.

## Interaction

The example tours plan and billing-period combinations every 2.6s, replaying the price tween. The selected plan prints SELECTED PLAN beside its pressed CTA; all of it renders instantly under reduced motion.
