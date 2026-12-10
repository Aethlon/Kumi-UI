import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const citationCardVariants = cva(
  "flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-card)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 motion-reduce:transition-none sm:p-5",
  {
    variants: {
      variant: {
        default: "",
        muted: "border-border/25 bg-muted/30 shadow-none",
        quiet: "border-border/25 bg-transparent shadow-none",
      },
      size: {
        sm: "gap-2 p-3 sm:p-3",
        default: "",
        lg: "gap-4 p-5 sm:p-6",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CitationCardVariantProps = VariantProps<typeof citationCardVariants>
