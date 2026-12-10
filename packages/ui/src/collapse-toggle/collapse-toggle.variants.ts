import { cva, type VariantProps } from "class-variance-authority"

/* Applied over the shared Button primitive; `quiet` drops the outline. */
export const collapseToggleVariants = cva("", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground hover:text-foreground",
    },
    size: {
      sm: "text-xs",
      default: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export type CollapseToggleVariantProps = VariantProps<typeof collapseToggleVariants>
