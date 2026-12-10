import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the dialog surface max-width. Semantic tokens only. */
export const wizardDialogVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-xs",
      default: "sm:max-w-md",
      lg: "sm:max-w-lg",
    },
  },
  defaultVariants: { size: "default" },
})

export type WizardDialogVariantProps = VariantProps<
  typeof wizardDialogVariants
>
