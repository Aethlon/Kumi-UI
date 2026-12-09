import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, quiet hairline, no page-level overflow. */
export const generatedTableCardVariants = cva(
  "flex w-full min-w-0 max-w-full flex-col gap-3 overflow-hidden rounded-2xl border border-border/35 bg-card p-3.5 text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduced:transition-none",
  {
    variants: {
      variant: {
        default: "bg-card",
        quiet: "bg-muted/35 shadow-none",
      },
      size: {
        sm: "gap-2 p-3",
        md: "gap-3 p-3.5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type GeneratedTableCardVariantProps = VariantProps<
  typeof generatedTableCardVariants
>
