import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const verdictCardVariants = cva(
  "flex w-full min-w-0 flex-col gap-4 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:p-6",
  {
    variants: {
      variant: {
        default: "",
        muted: "border-border/25 bg-muted/30 shadow-none",
        quiet: "border-border/25 bg-transparent shadow-none",
      },
      size: {
        sm: "gap-3 p-3 sm:p-4",
        default: "",
        lg: "gap-5 p-6 sm:p-8",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type VerdictCardVariantProps = VariantProps<typeof verdictCardVariants>
