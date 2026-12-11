import { cva, type VariantProps } from "class-variance-authority"

/* Chip row for one-tap replies; layout switches between wrap and a scroll row. */
export const quickRepliesVariants = cva("flex max-w-full min-w-0 gap-1.5", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    layout: {
      wrap: "flex-wrap",
      scroll: "flex-nowrap overflow-x-auto overscroll-x-contain pb-1",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", layout: "wrap", size: "md" },
})

export type QuickRepliesVariantProps = VariantProps<typeof quickRepliesVariants>
