import { cva, type VariantProps } from "class-variance-authority"

export const userMessageVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export type UserMessageVariantProps = VariantProps<typeof userMessageVariants>
