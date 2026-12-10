import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no surface of its own by default, no bold except the title. */
export const chartHeaderVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground",
      panel: "rounded-xl border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)] sm:p-4",
    },
    size: {
      sm: "[&_[data-slot=chart-header-title]]:text-sm",
      md: "[&_[data-slot=chart-header-title]]:text-base",
      lg: "[&_[data-slot=chart-header-title]]:text-lg",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ChartHeaderVariantProps = VariantProps<typeof chartHeaderVariants>
