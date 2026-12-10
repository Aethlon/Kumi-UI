import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte wizard shell, hairline footer rule, no shadows. */
export const wizardNavVariants = cva(
  "flex w-full max-w-full flex-col gap-4 font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        compact: "[&_[data-slot=step-nav]]:opacity-90",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type WizardNavVariantProps = VariantProps<typeof wizardNavVariants>
