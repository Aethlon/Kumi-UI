import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const errorRateVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-6 shadow-[var(--shadow-surface)] sm:p-7",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-4 text-sm",
        md: "gap-5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* One period bar. `breach` is a rose spike at/above threshold, `tick` a
   below-threshold period rendered as a tiny baseline tick so the chart stays
   sparse, and `empty` a zero period kept invisible to hold its column. */
export const errorRateBarVariants = cva(
  "h-[3px] w-[3px] shrink-0 origin-bottom rounded-t-[1px] transition-transform duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        breach: "bg-rx-rose",
        tick: "bg-foreground/25",
        empty: "bg-transparent opacity-0",
      },
    },
    defaultVariants: { tone: "empty" },
  },
)

export type ErrorRateVariantProps = VariantProps<typeof errorRateVariants>
export type ErrorRateBarVariantProps = VariantProps<typeof errorRateBarVariants>
