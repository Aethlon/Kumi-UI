import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte result surface, hairline ring, no palette utilities. */
export const conversationSearchVariants = cva(
  "flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent/70 active:scale-[0.99] motion-reduce:transition-none sm:min-h-0",
  {
    variants: {
      variant: {
        default: "bg-card shadow-[var(--shadow-surface)] hover:bg-accent",
        quiet: "hover:bg-muted/60",
      },
      size: {
        sm: "px-2.5 py-2 [&_[data-slot=conversation-search-title]]:text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ConversationSearchVariantProps = VariantProps<typeof conversationSearchVariants>
