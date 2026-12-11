import { cva, type VariantProps } from "class-variance-authority"

/* Applied over the shared Button primitive; `quiet` drops the outline.
   `min-h-11` keeps the touch target at 44px even in the small size. */
export const expandAllVariants = cva("min-h-11", {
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

export type ExpandAllVariantProps = VariantProps<typeof expandAllVariants>
