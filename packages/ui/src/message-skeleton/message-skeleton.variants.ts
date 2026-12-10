import { cva, type VariantProps } from "class-variance-authority"

/* Layout for a single placeholder message; align flips the row direction. */
export const messageSkeletonVariants = cva("flex w-full max-w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "opacity-70",
    },
    align: {
      start: "flex-row",
      end: "flex-row-reverse",
    },
    size: {
      sm: "gap-2",
      md: "gap-2.5",
      lg: "gap-3",
    },
  },
  defaultVariants: { variant: "default", align: "start", size: "md" },
})

export type MessageSkeletonVariantProps = VariantProps<typeof messageSkeletonVariants>
