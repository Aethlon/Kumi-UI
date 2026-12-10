import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte card, one hairline, no palette utilities. */
export const stopwatchCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-3 [&_[data-stopwatch-value]]:text-2xl",
        md: "",
        lg: "p-5 [&_[data-stopwatch-value]]:text-4xl",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type StopwatchCardVariantProps = VariantProps<typeof stopwatchCardVariants>
