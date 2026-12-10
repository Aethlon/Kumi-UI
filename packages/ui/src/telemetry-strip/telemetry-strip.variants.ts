import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const telemetryStripVariants = cva(
  "flex w-full flex-wrap items-start gap-2 rounded-2xl font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "text-foreground",
      },
      size: {
        sm: "px-2 py-2",
        md: "px-3 py-3",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TelemetryStripVariantProps = VariantProps<typeof telemetryStripVariants>
