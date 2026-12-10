import { cva, type VariantProps } from "class-variance-authority"

export const messageRowVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      compact: "[&_[data-slot=message-content]]:gap-1 [&_[data-slot=bubble-content]]:py-1.5",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export type MessageRowVariantProps = VariantProps<typeof messageRowVariants>
