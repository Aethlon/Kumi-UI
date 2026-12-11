import { cva, type VariantProps } from "class-variance-authority"

export const fieldErrorVariants = cva(
  "s02-pop-in flex items-start gap-1.5 font-normal text-destructive transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&>svg]:mt-0.5 [&>svg]:shrink-0",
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

export type FieldErrorVariantProps = VariantProps<typeof fieldErrorVariants>
