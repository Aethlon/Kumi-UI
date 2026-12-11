import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Matte row, hairline ring. */
export const relationCardVariants = cva(
  "flex w-full flex-wrap items-center gap-x-2 gap-y-2 rounded-lg border border-border/35 bg-card px-3 py-2.5 text-left shadow-[var(--shadow-surface)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "hover:bg-accent/40 active:bg-accent/60",
        quiet: "border-border/25 bg-transparent shadow-none hover:bg-accent/30 active:bg-accent/50",
      },
      size: {
        sm: "px-2.5 py-2",
        md: "px-3 py-2.5",
      },
      selected: {
        true: "border-brand/50 bg-accent/50",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", selected: false },
  },
)

export type RelationCardVariantProps = VariantProps<typeof relationCardVariants>
