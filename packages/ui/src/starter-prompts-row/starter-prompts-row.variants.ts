import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline ring, no palette utilities. */
export const starterPromptsRowVariants = cva(
  "group flex min-h-11 w-full min-w-0 flex-col gap-1 rounded-2xl border border-border/35 bg-card p-3.5 text-left shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px active:scale-[0.985] aria-disabled:pointer-events-none aria-disabled:opacity-50 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/35 bg-background/85 hover:bg-muted/50",
      },
      size: {
        sm: "p-3 [&_[data-slot=starter-prompt-title]]:text-xs",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type StarterPromptsRowVariantProps = VariantProps<typeof starterPromptsRowVariants>
