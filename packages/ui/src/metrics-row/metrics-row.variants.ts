import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const metricsRowVariants = cva(
  "w-full rounded-2xl font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "text-foreground",
      },
      size: {
        sm: "px-3 py-1",
        md: "px-4 py-1.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MetricsRowVariantProps = VariantProps<typeof metricsRowVariants>
