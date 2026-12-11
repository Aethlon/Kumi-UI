import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte chip surface, hairline ring, no palette utilities. */
export const followUpPromptsVariants = cva(
  "inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-border/35 bg-card px-3 py-1.5 text-left text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-safe:hover:-translate-y-px motion-reduce:transition-none sm:min-h-8",
  {
    variants: {
      variant: {
        default: "",
        quiet:
          "border-transparent bg-transparent text-muted-foreground shadow-none hover:bg-muted/60 hover:text-foreground",
      },
      size: {
        sm: "min-h-11 px-2.5 text-xs sm:min-h-7",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type FollowUpPromptsVariantProps = VariantProps<typeof followUpPromptsVariants>
