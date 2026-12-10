import { cva, type VariantProps } from "class-variance-authority"

export const replyChainVariants = cva(
  "group/reply-chain flex min-w-0 flex-col text-sm font-normal motion-reduce:transition-none",
  {
    variants: {
      variant: { default: "", quiet: "opacity-90" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ReplyChainVariantProps = VariantProps<typeof replyChainVariants>
