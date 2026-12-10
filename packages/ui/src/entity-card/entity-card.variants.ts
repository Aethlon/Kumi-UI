import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Matte card, hairline ring. */
export const entityCardVariants = cva(
  "group/entity-card flex w-full flex-col gap-2.5 rounded-2xl border border-border/35 bg-card p-3.5 text-left shadow-[var(--shadow-card)] transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "hover:bg-accent/40",
        quiet: "border-border/25 bg-transparent shadow-none hover:bg-accent/30",
      },
      size: {
        sm: "p-3",
        md: "p-3.5",
      },
      selected: {
        true: "border-brand/50 bg-accent/50",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", selected: false },
  },
)

export type EntityCardVariantProps = VariantProps<typeof entityCardVariants>
