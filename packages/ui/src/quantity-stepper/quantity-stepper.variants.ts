import { cva, type VariantProps } from "class-variance-authority"

export const quantityStepperVariants = cva(
  "inline-flex items-center gap-1 rounded-lg border border-border/35 bg-card p-1 font-normal transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-ring",
  {
    variants: {
      variant: { default: "", quiet: "border-transparent bg-transparent" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuantityStepperVariantProps = VariantProps<typeof quantityStepperVariants>
