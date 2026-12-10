import { cva, type VariantProps } from "class-variance-authority"

export const stackLayoutVariants = cva("flex w-full min-w-0 flex-col", {
  variants: {
    variant: {
      default: "",
      divided: "divide-y divide-border/35",
    },
    size: {
      none: "gap-0",
      sm: "gap-2",
      default: "gap-3 sm:gap-4",
      lg: "gap-5 sm:gap-6",
      xl: "gap-6 sm:gap-8",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
  },
  defaultVariants: { variant: "default", size: "default", align: "stretch" },
})

export type StackLayoutVariantProps = VariantProps<typeof stackLayoutVariants>
