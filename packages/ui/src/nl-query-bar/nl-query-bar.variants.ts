import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: opaque matte bar, one hairline, no palette utilities. */
export const nlQueryBarVariants = cva(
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

export const nlQuerySuggestionVariants = cva(
  "rounded-md border border-border/35 bg-muted/50 px-2.5 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent hover:bg-muted",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export type NlQueryBarVariantProps = VariantProps<typeof nlQueryBarVariants>
export type NlQuerySuggestionVariantProps = VariantProps<
  typeof nlQuerySuggestionVariants
>
