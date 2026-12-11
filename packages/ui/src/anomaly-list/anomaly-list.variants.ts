import { cva, type VariantProps } from "class-variance-authority"

export const anomalyListVariants = cva(
  "w-full min-w-0 divide-y divide-border/25 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-background",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const anomalyListRowVariants = cva(
  "flex min-h-11 w-full min-w-0 items-center gap-3 px-3 py-2.5 text-left transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      selected: {
        true: "bg-accent",
        false: "hover:bg-accent/60",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type AnomalyListVariantProps = VariantProps<typeof anomalyListVariants>
export type AnomalyListRowVariantProps = VariantProps<typeof anomalyListRowVariants>
