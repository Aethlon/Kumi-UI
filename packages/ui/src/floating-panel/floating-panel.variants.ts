import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the panel width. Semantic tokens only. */
export const floatingPanelVariants = cva("", {
  variants: {
    size: {
      sm: "w-60",
      default: "w-72",
      lg: "w-80",
    },
  },
  defaultVariants: { size: "default" },
})

export type FloatingPanelVariantProps = VariantProps<
  typeof floatingPanelVariants
>
