import { cva, type VariantProps } from "class-variance-authority"

export const chatBubbleVariants = cva(
  "s02-reveal flex w-full min-w-0 [&_[data-slot=bubble-content]]:transition-[background-color,color] [&_[data-slot=bubble-content]]:duration-200 [&_[data-slot=bubble-content]]:ease-[var(--ease-snappy)] [&_[data-slot=bubble-content]]:motion-reduce:transition-none",
  {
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
