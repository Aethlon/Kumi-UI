import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte result surface, hairline ring, no palette utilities. */
export const messageSearchVariants = cva(
  "flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg px-3 py-2.5 text-left transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-0",
  {
    variants: {
      variant: {
        default: "bg-card shadow-[var(--shadow-surface)] hover:bg-accent",
        quiet: "hover:bg-muted/60",
      },
      size: {
        sm: "px-2.5 py-2 [&_[data-slot=message-search-text]]:text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MessageSearchVariantProps = VariantProps<typeof messageSearchVariants>
