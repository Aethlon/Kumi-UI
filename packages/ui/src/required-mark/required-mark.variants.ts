import { cva, type VariantProps } from "class-variance-authority"

export const requiredMarkVariants = cva(
  "inline-flex shrink-0 items-center font-normal leading-none select-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      tone: {
        default: "text-destructive",
        brand: "text-brand",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { tone: "default", size: "default" },
  },
)

export type RequiredMarkVariantProps = VariantProps<typeof requiredMarkVariants>
