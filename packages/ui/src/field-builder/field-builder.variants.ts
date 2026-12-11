import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. Matte panel + hairline border. */
export const fieldBuilderVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        default: "p-4",
        sm: "p-3",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

/** Type chips: pressed state is carried by `aria-pressed`, never colour alone. */
export const fieldTypeChipVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/40 px-2.5 text-xs font-normal text-muted-foreground transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      size: {
        default: "",
        sm: "min-h-11 px-2 text-[0.7rem]",
      },
    },
    defaultVariants: { size: "default" },
  },
)

export type FieldBuilderVariantProps = VariantProps<typeof fieldBuilderVariants>
export type FieldTypeChipVariantProps = VariantProps<typeof fieldTypeChipVariants>
