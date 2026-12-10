import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const telemetryCardVariants = cva(
  "flex w-full max-w-sm flex-col gap-2 rounded-2xl font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]",
        quiet: "text-foreground",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TelemetryCardVariantProps = VariantProps<typeof telemetryCardVariants>
