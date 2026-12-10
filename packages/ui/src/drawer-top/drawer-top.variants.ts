import { cva, type VariantProps } from "class-variance-authority"

/* Size maps onto the drawer max height. Semantic tokens only. */
export const drawerTopVariants = cva("", {
  variants: {
    size: {
      sm: "max-h-[45dvh]",
      default: "max-h-[60dvh]",
      lg: "max-h-[80dvh]",
    },
  },
  defaultVariants: { size: "default" },
})

export type DrawerTopVariantProps = VariantProps<typeof drawerTopVariants>
