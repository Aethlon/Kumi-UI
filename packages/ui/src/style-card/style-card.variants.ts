import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, quiet hairline, brand ring when selected. */
export const styleCardVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3.5 text-foreground shadow-[var(--shadow-surface)] transition-[border-color,box-shadow,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduced:transition-none",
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
      selected: {
        true: "border-brand/70 ring-1 ring-brand/70",
        false: "hover:border-border/60",
      },
    },
    defaultVariants: { variant: "default", size: "md", selected: false },
  },
)

export type StyleCardVariantProps = VariantProps<typeof styleCardVariants>
