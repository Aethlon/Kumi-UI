import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const promptLibraryRowVariants = cva(
  "flex min-h-11 w-56 shrink-0 snap-start flex-col gap-1 rounded-2xl border border-border/35 bg-card p-3 text-left shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.98] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px motion-reduce:transition-none sm:min-h-0 sm:w-64",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-background/85 hover:bg-muted/50",
      },
      size: {
        sm: "w-48 p-2.5 sm:w-56 [&_[data-slot=prompt-library-label]]:text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type PromptLibraryRowVariantProps = VariantProps<typeof promptLibraryRowVariants>
