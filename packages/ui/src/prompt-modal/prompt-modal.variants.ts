import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the dialog surface max-width. Semantic tokens only. */
export const promptModalVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-xs",
      default: "sm:max-w-sm",
      lg: "sm:max-w-lg",
    },
  },
  defaultVariants: { size: "default" },
})

export type PromptModalVariantProps = VariantProps<typeof promptModalVariants>
