import { cva, type VariantProps } from "class-variance-authority"

export const conversationListItemVariants = cva(
  "flex w-full min-w-0 items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm font-normal outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: { default: "bg-transparent hover:bg-accent/70", quiet: "bg-transparent text-muted-foreground hover:bg-accent/50 hover:text-foreground", selected: "bg-accent text-foreground" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ConversationListItemVariantProps = VariantProps<typeof conversationListItemVariants>
