import { cva, type VariantProps } from "class-variance-authority"

/* Matte card shell; size sets padding and (via descendant selector) time size. */
export const clockDisplayVariants = cva(
  "flex w-full max-w-md flex-col gap-1.5 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] [&_[data-clock-time]]:text-3xl",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "max-w-sm p-3 [&_[data-clock-time]]:text-2xl",
        md: "",
        lg: "max-w-lg p-5 [&_[data-clock-time]]:text-4xl",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ClockDisplayVariantProps = VariantProps<typeof clockDisplayVariants>
