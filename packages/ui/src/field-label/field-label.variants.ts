import { cva, type VariantProps } from "class-variance-authority"

export const fieldLabelVariants = cva(
  "flex w-fit max-w-full flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-normal text-foreground select-none transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type FieldLabelVariantProps = VariantProps<typeof fieldLabelVariants>
