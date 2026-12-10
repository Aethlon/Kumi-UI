import { cva, type VariantProps } from "class-variance-authority"

export const formSummaryVariants = cva(
  "grid min-w-0 gap-2.5 rounded-2xl border p-4 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        destructive: "border-destructive/35 bg-muted/30",
        neutral: "border-border/35 bg-card",
      },
      size: {
        sm: "p-3",
        default: "p-4",
      },
    },
    defaultVariants: { variant: "destructive", size: "default" },
  },
)

export type FormSummaryVariantProps = VariantProps<typeof formSummaryVariants>
