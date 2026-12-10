import { cva, type VariantProps } from "class-variance-authority"

/* Matte card shell; size sets padding and (via descendant selector) readout size. */
export const timerDisplayVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-card)] transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] [&_[data-timer-value]]:text-3xl",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "max-w-sm p-3 [&_[data-timer-value]]:text-2xl",
        md: "",
        lg: "max-w-lg p-5 [&_[data-timer-value]]:text-4xl",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TimerDisplayVariantProps = VariantProps<typeof timerDisplayVariants>
