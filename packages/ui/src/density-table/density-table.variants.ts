import { cva, type VariantProps } from "class-variance-authority"

export const densityTableVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-foreground",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "border-border/25 bg-transparent",
      },
      density: {
        compact: "[&_td]:py-1.5 [&_th]:h-8",
        comfortable: "[&_td]:py-3.5 [&_th]:h-11",
      },
    },
    defaultVariants: { variant: "default", density: "comfortable" },
  },
)

export type DensityTableVariantProps = VariantProps<typeof densityTableVariants>
