import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const chartBrushVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "bg-background text-foreground",
      },
      size: {
        sm: "p-3",
        md: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ChartBrushVariantProps = VariantProps<typeof chartBrushVariants>
