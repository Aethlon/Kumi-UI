import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: semantic text colors, hairline-free inline meta row. */
export const readingIndicatorVariants = cva(
  "inline-flex min-w-0 items-center gap-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        quiet: "text-muted-foreground/70",
      },
      size: {
        sm: "h-6 text-xs",
        md: "h-7 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ReadingIndicatorVariantProps = VariantProps<typeof readingIndicatorVariants>
