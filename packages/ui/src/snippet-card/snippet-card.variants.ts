import { cva, type VariantProps } from "class-variance-authority"

export const snippetCardVariants = cva(
  "w-full min-w-0 max-w-xl text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        card: "overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]",
        plain: "rounded-lg bg-muted/40",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "card", density: "default" },
  },
)

export type SnippetCardVariantProps = VariantProps<typeof snippetCardVariants>
