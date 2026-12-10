import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the drawer width. Semantic tokens only. */
export const drawerRightVariants = cva("", {
  variants: {
    size: {
      sm: "w-[70%] sm:w-80",
      default: "w-[75%] sm:w-96",
      lg: "w-[85%] sm:w-[28rem]",
    },
  },
  defaultVariants: { size: "default" },
})

export type DrawerRightVariantProps = VariantProps<typeof drawerRightVariants>
