import { cva, type VariantProps } from "class-variance-authority"

export const editedMessageVariants = cva(
  "group/edited-message flex min-w-0 flex-col gap-1.5 text-sm font-normal text-foreground motion-reduce:transition-none",
  {
    variants: {
      variant: { default: "", quiet: "opacity-90" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type EditedMessageVariantProps = VariantProps<typeof editedMessageVariants>
