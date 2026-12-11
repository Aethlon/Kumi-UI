import { cva, type VariantProps } from "class-variance-authority"

export const insightListVariants = cva(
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

export const insightListRowVariants = cva(
  "flex min-h-11 w-full min-w-0 items-center gap-3 px-3 py-2.5 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-accent active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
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

export type InsightListVariantProps = VariantProps<typeof insightListVariants>
export type InsightListRowVariantProps = VariantProps<typeof insightListRowVariants>
