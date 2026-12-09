import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card surface, hairline border, eased hover lift. */
export const embedCardVariants = cva(
  "group/embed-card flex w-full min-w-0 items-start gap-3 rounded-2xl border border-border/35 bg-card p-3 text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,box-shadow,transform,background-color] duration-200 ease-[var(--ease-snappy)] outline-none focus-within:ring-3 focus-within:ring-ring/50 motion-safe:hover:-translate-y-0.5 hover:border-border/60 hover:shadow-[var(--shadow-modal)] motion-reduce:transition-none sm:p-3.5",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/40 shadow-none hover:shadow-none",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type EmbedCardVariantProps = VariantProps<typeof embedCardVariants>
