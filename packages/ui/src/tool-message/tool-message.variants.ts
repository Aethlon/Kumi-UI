import { cva, type VariantProps } from "class-variance-authority"

export const toolMessageVariants = cva("w-full min-w-0", {
  variants: {
    variant: {
      default: "rounded-lg border border-border/35 bg-muted/30",
      quiet: "rounded-lg border border-border/35 bg-transparent",
    },
    size: {
      sm: "[&_[data-slot=bubble-content]]:text-xs",
      md: "",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export type ToolMessageVariantProps = VariantProps<typeof toolMessageVariants>
