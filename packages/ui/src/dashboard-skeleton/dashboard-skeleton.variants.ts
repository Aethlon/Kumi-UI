import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const dashboardSkeletonVariants = cva("flex w-full text-foreground", {
  variants: {
    variant: {
      default: "gap-4",
      quiet: "gap-4 border-transparent bg-transparent shadow-none",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type DashboardSkeletonVariantProps = VariantProps<typeof dashboardSkeletonVariants>
