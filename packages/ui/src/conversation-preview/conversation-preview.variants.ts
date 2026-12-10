import { cva, type VariantProps } from "class-variance-authority"

export const conversationPreviewVariants = cva(
  "flex w-full min-w-0 items-start gap-3 rounded-2xl border border-border/35 bg-card px-3.5 py-3 text-left text-sm font-normal outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: { default: "hover:bg-accent/60", quiet: "bg-transparent hover:bg-accent/40" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ConversationPreviewVariantProps = VariantProps<typeof conversationPreviewVariants>
