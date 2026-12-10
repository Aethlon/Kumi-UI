import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte bar, one hairline, no palette utilities. */
export const semanticSearchBarVariants = cva(
  "w-full rounded-2xl border border-border/35 bg-card font-normal text-card-foreground shadow-[var(--shadow-card)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-2.5",
        md: "p-3",
        lg: "p-4",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const semanticSearchChipVariants = cva(
  "rounded-md border px-2.5 py-1.5 text-sm font-normal transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
  {
    variants: {
      active: {
        true: "border-brand/60 bg-brand text-brand-foreground",
        false:
          "border-border/35 bg-muted/50 text-muted-foreground hover:bg-accent hover:text-foreground",
      },
    },
    defaultVariants: { active: false },
  },
)

export type SemanticSearchBarVariantProps = VariantProps<
  typeof semanticSearchBarVariants
>
export type SemanticSearchChipVariantProps = VariantProps<
  typeof semanticSearchChipVariants
>
