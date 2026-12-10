import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte chart shell, hairline border, no bold body text. */
export const chartCardVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
      outline: "rounded-2xl border border-border/35 bg-transparent",
      quiet: "bg-transparent",
    },
    size: {
      sm: "p-3 text-xs [&_[data-slot=chart-card-title]]:text-sm",
      md: "p-4 text-sm",
      lg: "p-5 text-sm [&_[data-slot=chart-card-title]]:text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ChartCardVariantProps = VariantProps<typeof chartCardVariants>
