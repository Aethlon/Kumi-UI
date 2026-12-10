import { cva, type VariantProps } from "class-variance-authority"

export const ctaBandVariants = cva(
  "w-full min-w-0 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-y border-border/35 bg-muted/50",
        card: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        brand: "border-y border-transparent bg-brand text-brand-foreground",
        quiet: "border-transparent bg-transparent",
      },
      size: {
        sm: "px-4 py-5 sm:px-6",
        default: "px-4 py-7 sm:px-6 sm:py-8",
        lg: "px-4 py-9 sm:px-8 sm:py-12",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CtaBandVariantProps = VariantProps<typeof ctaBandVariants>
