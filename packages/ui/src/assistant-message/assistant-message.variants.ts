import { cva, type VariantProps } from "class-variance-authority"

export const assistantMessageVariants = cva("w-full min-w-0", {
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

export type AssistantMessageVariantProps = VariantProps<typeof assistantMessageVariants>
