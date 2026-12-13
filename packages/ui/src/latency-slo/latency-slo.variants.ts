import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const latencySloVariants = cva(
  "flex flex-col rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "p-6 shadow-[var(--shadow-surface)] sm:p-7",
        quiet: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-4 text-sm",
        md: "gap-5 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

/* Chart height per size; the SVG stretches to fill it. */
export const latencySloChartVariants = cva("relative w-full touch-pan-y", {
  variants: {
    size: {
      sm: "h-16",
      md: "h-20",
    },
  },
  defaultVariants: { size: "md" },
})

export type LatencySloVariantProps = VariantProps<typeof latencySloVariants>
export type LatencySloChartVariantProps = VariantProps<typeof latencySloChartVariants>
