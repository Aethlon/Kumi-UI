import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. Hairlines stay at
   border/25–35; the highlighted plan swaps the neutral hairline for the
   brand hairline ring. Cards cap at rounded-2xl. */
export const pricingBlockVariants = cva("w-full text-foreground", {
  variants: {
    variant: {
      /** Bare section: header, toggle and plan columns on the page canvas. */
      default: "",
      /** Matte panel chrome around the whole section. */
      panel:
        "rounded-2xl border border-border/35 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6",
    },
  },
  defaultVariants: { variant: "default" },
})

export type PricingBlockVariantProps = VariantProps<typeof pricingBlockVariants>

export const pricingPlanVariants = cva(
  "relative flex flex-col rounded-2xl border border-border/35 bg-card p-5 text-left shadow-[var(--shadow-surface)] transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-within:ring-3 focus-within:ring-ring/50",
  {
    variants: {
      highlighted: {
        true: "border-brand/35 shadow-[var(--shadow-card)] ring-1 ring-brand/35",
        false: "",
      },
      selected: {
        true: "border-foreground/35",
        false: "",
      },
      disabled: {
        true: "opacity-60",
        false: "",
      },
    },
    defaultVariants: { highlighted: false, selected: false, disabled: false },
  },
)

export type PricingPlanVariantProps = VariantProps<typeof pricingPlanVariants>
