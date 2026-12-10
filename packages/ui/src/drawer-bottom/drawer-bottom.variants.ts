import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the drawer max height. Semantic tokens only. */
export const drawerBottomVariants = cva("", {
  variants: {
    size: {
      sm: "max-h-[50dvh]",
      default: "max-h-[70dvh]",
      lg: "max-h-[92dvh]",
    },
  },
  defaultVariants: { size: "default" },
})

export type DrawerBottomVariantProps = VariantProps<
  typeof drawerBottomVariants
>
