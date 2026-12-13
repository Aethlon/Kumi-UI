import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const requestRateVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-5 shadow-[var(--shadow-surface)] sm:p-6",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-3 text-sm",
        md: "gap-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type RequestRateVariantProps = VariantProps<typeof requestRateVariants>
