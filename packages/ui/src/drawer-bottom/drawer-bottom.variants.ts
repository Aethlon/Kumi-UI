import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the drawer max height. Semantic tokens only. */
export const drawerBottomVariants = cva("", {
  variants: {
    size: {
      sm: "max-h-[45dvh]",
      default: "max-h-[70dvh]",
      lg: "max-h-[90dvh]",
    },
  },
  defaultVariants: { size: "default" },
})

export type DrawerBottomVariantProps = VariantProps<
  typeof drawerBottomVariants
>
