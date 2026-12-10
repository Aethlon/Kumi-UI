import { cva, type VariantProps } from "class-variance-authority"

export const snippetBarVariants = cva(
  "flex min-w-0 items-center gap-2 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        bar: "rounded-lg border border-border/35 bg-card px-3 py-2 shadow-[var(--shadow-card)]",
        dashed: "rounded-lg border border-dashed border-border/35 bg-muted/40 px-3 py-2",
        plain: "px-1 py-1",
      },
      density: {
        default: "",
        compact: "",
      },
    },
    defaultVariants: { variant: "bar", density: "default" },
  },
)

export type SnippetBarVariantProps = VariantProps<typeof snippetBarVariants>
