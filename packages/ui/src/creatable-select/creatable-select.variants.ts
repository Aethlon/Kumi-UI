import { cva, type VariantProps } from "class-variance-authority"

export const creatableSelectVariants = cva(
  "relative grid w-full max-w-sm gap-1.5 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: { default: "", quiet: "text-muted-foreground" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CreatableSelectVariantProps = VariantProps<typeof creatableSelectVariants>
