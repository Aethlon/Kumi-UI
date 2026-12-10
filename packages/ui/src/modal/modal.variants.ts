import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the dialog surface max-width. Semantic tokens only. */
export const modalVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-xs",
      default: "sm:max-w-sm",
      lg: "sm:max-w-lg",
      xl: "sm:max-w-xl",
    },
  },
  defaultVariants: { size: "default" },
})

export type ModalVariantProps = VariantProps<typeof modalVariants>
