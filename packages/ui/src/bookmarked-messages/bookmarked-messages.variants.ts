import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte row surface, hairline ring, no palette utilities. */
export const bookmarkedMessagesVariants = cva(
  "flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg border border-border/35 px-3 py-2.5 text-left transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-0",
  {
    variants: {
      variant: {
        default: "bg-card shadow-[var(--shadow-surface)] hover:bg-accent",
        quiet: "bg-transparent hover:bg-muted/60",
      },
      size: {
        sm: "px-2.5 py-2 [&_[data-slot=bookmarked-message-text]]:text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type BookmarkedMessagesVariantProps = VariantProps<typeof bookmarkedMessagesVariants>
