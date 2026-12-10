import { cva, type VariantProps } from "class-variance-authority"

export const clusterLayoutVariants = cva("flex w-full min-w-0 flex-wrap", {
  variants: {
    size: {
      none: "gap-0",
      xs: "gap-1.5",
      sm: "gap-2",
      default: "gap-3",
      lg: "gap-4 sm:gap-5",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      baseline: "items-baseline",
      stretch: "items-stretch",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
    },
  },
  defaultVariants: { size: "default", align: "center", justify: "start" },
})

export type ClusterLayoutVariantProps = VariantProps<typeof clusterLayoutVariants>
