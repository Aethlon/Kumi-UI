import { cva, type VariantProps } from "class-variance-authority"

export const smartChartVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type SmartChartVariantProps = VariantProps<typeof smartChartVariants>
