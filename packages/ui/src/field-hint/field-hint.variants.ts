import { cva, type VariantProps } from "class-variance-authority"

export const fieldHintVariants = cva(
  "s02-pop-in font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
      tone: {
        default: "",
        quiet: "text-muted-foreground/75",
      },
    },
    defaultVariants: { size: "sm", tone: "default" },
  },
)

export type FieldHintVariantProps = VariantProps<typeof fieldHintVariants>
