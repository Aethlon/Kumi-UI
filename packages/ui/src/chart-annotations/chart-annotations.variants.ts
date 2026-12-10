import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel, hairline track, no bold. */
export const chartAnnotationsVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "rounded-2xl border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)] sm:p-4",
      quiet: "p-1",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm [&_[data-slot=chart-annotations-row]]:py-3",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type ChartAnnotationsVariantProps = VariantProps<typeof chartAnnotationsVariants>
