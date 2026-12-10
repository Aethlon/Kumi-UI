import { cva, type VariantProps } from "class-variance-authority"

export const chatFooterVariants = cva("flex w-full min-w-0 flex-col gap-1.5 px-3", {
  variants: {
    variant: {
      default: "border-t border-border/35 bg-card",
      borderless: "bg-transparent",
    },
    size: {
      sm: "py-2",
      md: "py-2.5",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export type ChatFooterVariantProps = VariantProps<typeof chatFooterVariants>
