import { cva, type VariantProps } from "class-variance-authority"

export const drawerNavVariants = cva("min-w-0 text-foreground", {
  variants: {
    variant: {
      default: "rounded-2xl border border-border/35 bg-card text-card-foreground",
      quiet: "border border-transparent bg-transparent",
      inset: "rounded-2xl border border-border/35 bg-muted/40",
    },
    size: {
      sm: "gap-2 p-2",
      md: "gap-3 p-3",
      lg: "gap-4 p-4",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type DrawerNavVariantProps = VariantProps<typeof drawerNavVariants>
