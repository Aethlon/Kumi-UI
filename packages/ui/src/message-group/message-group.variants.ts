import { cva, type VariantProps } from "class-variance-authority"

export const messageGroupVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      divided: "border-t border-border/35 pt-4",
    },
    align: {
      start: "",
      end: "[&_[data-slot=message-group-inner]]:items-end",
    },
  },
  defaultVariants: {
    variant: "default",
    align: "start",
  },
})

export type MessageGroupVariantProps = VariantProps<typeof messageGroupVariants>
