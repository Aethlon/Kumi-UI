import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte popover shell, hairline border, no glass. */
export const chartTooltipVariants = cva(
  "w-fit max-w-64 min-w-40 font-normal",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-popover p-2.5 text-popover-foreground shadow-[var(--shadow-modal)]",
        quiet: "rounded-lg border border-dashed border-border/35 bg-card p-2.5 text-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ChartTooltipVariantProps = VariantProps<typeof chartTooltipVariants>
