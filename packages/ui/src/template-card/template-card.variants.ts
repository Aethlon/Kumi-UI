import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. The applied state is driven
   by the `data-applied` attribute the component sets, so a used template
   earns a quiet brand hairline instead of a second card style. */
export const templateCardVariants = cva(
  "flex w-full flex-col gap-3 rounded-2xl border border-border/35 bg-card text-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)] outline-none hover:border-border/60 focus-visible:ring-3 focus-visible:ring-ring/50 data-[applied=true]:border-brand/40 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "bg-muted/50 shadow-none",
      },
      size: {
        default: "p-4",
        compact: "gap-2 p-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

/* Placeholder tokens inside the preview. Unfilled tokens are the ones that
   still need a value, so they sit on a plain brand wash; filled tokens get
   a brand hairline because their value is now part of the prompt. */
export const templateCardTokenVariants = cva(
  "rounded-md px-1 py-0.5 font-dotmatrix text-[0.8rem] break-words whitespace-pre-wrap transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      filled: {
        true: "border border-brand/25 bg-brand/10 text-brand",
        false: "bg-brand/10 text-brand",
      },
    },
    defaultVariants: { filled: false },
  },
)

export type TemplateCardVariantProps = VariantProps<typeof templateCardVariants>
export type TemplateCardTokenVariantProps = VariantProps<typeof templateCardTokenVariants>
