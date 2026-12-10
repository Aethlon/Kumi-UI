import { cva, type VariantProps } from "class-variance-authority"

export const chatBubbleVariants = cva("s02-reveal flex w-full min-w-0", {
  variants: {
    tone: {
      user: "justify-end",
      assistant: "justify-start",
      system: "justify-center",
      tool: "justify-start",
    },
  },
  defaultVariants: {
    tone: "assistant",
  },
})

export type ChatBubbleVariantProps = VariantProps<typeof chatBubbleVariants>
