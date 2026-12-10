import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the sheet width. Semantic tokens only. */
export const slideOverVariants = cva("", {
  variants: {
    size: {
      sm: "sm:max-w-xs",
      default: "sm:max-w-sm",
      lg: "sm:max-w-md",
    },
  },
  defaultVariants: { size: "default" },
})

export type SlideOverVariantProps = VariantProps<typeof slideOverVariants>
