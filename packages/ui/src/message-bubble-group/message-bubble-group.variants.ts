import { cva, type VariantProps } from "class-variance-authority"

export const messageBubbleGroupVariants = cva("gap-2.5", {
  variants: {
    variant: {
      default: "",
      compact: "gap-1.5",
    },
    align: {
      start: "items-start",
      end: "items-end",
    },
  },
  defaultVariants: {
    variant: "default",
    align: "start",
  },
})

export type MessageBubbleGroupVariantProps = VariantProps<typeof messageBubbleGroupVariants>
