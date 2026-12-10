import { cva, type VariantProps } from "class-variance-authority"

export const costEstimateVariants = cva(
  "flex w-full min-w-0 flex-col gap-2 rounded-lg border border-border/35 bg-card p-3 text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        compact: "border-border/35 bg-muted/45 p-2",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CostEstimateVariantProps = VariantProps<typeof costEstimateVariants>
