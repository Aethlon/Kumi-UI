import { cva, type VariantProps } from "class-variance-authority"

export const rangePresetsVariants = cva(
  "grid w-full gap-2 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: { default: "", quiet: "text-muted-foreground" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type RangePresetsVariantProps = VariantProps<typeof rangePresetsVariants>
