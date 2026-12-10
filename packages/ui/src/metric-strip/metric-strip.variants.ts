import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const metricStripVariants = cva(
  "flex w-full flex-wrap rounded-2xl font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "text-foreground",
      },
      size: {
        sm: "px-1 py-2",
        md: "px-2 py-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MetricStripVariantProps = VariantProps<typeof metricStripVariants>
