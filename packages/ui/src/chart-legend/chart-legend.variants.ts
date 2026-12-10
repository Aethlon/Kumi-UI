import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet swatches, hairline-free legend rows, no bold. */
export const chartLegendVariants = cva("w-full min-w-0 font-normal text-foreground", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground",
    },
    orientation: {
      horizontal: "flex flex-wrap items-center gap-1",
      vertical: "flex flex-col items-start gap-0.5",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-sm",
    },
  },
  defaultVariants: { variant: "default", orientation: "horizontal", size: "md" },
})

export type ChartLegendVariantProps = VariantProps<typeof chartLegendVariants>
