import { cva, type VariantProps } from "class-variance-authority"

export const messageListVariants = cva("relative flex min-h-0 w-full min-w-0 flex-col", {
  variants: {
    variant: {
      default: "",
      framed: "rounded-2xl border border-border/35 bg-background p-3 shadow-[var(--shadow-surface)]",
    },
    density: {
      comfortable: "[&_[data-slot=message-list-inner]]:gap-4",
      compact: "[&_[data-slot=message-list-inner]]:gap-2",
    },
  },
  defaultVariants: {
    variant: "default",
    density: "comfortable",
  },
})

export type MessageListVariantProps = VariantProps<typeof messageListVariants>
