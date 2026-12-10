import { cva, type VariantProps } from "class-variance-authority"

export const testResultsCardVariants = cva(
  "w-full max-w-md text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        card: "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)]",
        plain: "rounded-lg bg-muted/40 p-3",
      },
      density: {
        default: "",
        compact: "p-3",
      },
    },
    defaultVariants: { variant: "card", density: "default" },
  },
)

export type TestResultsCardVariantProps = VariantProps<typeof testResultsCardVariants>
