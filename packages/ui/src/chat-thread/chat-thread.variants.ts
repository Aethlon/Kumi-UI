import { cva, type VariantProps } from "class-variance-authority"

export const chatThreadVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "[&_[data-slot=chat-thread-replies]>div>div]:border-transparent",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export type ChatThreadVariantProps = VariantProps<typeof chatThreadVariants>
