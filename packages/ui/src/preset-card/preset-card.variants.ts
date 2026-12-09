import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte card, quiet hairline, brand ring while applied. */
export const presetCardVariants = cva(
  "group/preset-card flex w-full flex-col gap-3 overflow-hidden rounded-2xl border border-border/35 bg-card p-4 font-normal text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-ring/60",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/40",
      },
      size: {
        sm: "gap-2.5 p-3",
        md: "gap-3 p-4",
      },
      applied: {
        true: "border-brand/60 ring-1 ring-brand/40",
        false: "hover:border-border/60",
      },
    },
    defaultVariants: { variant: "default", size: "md", applied: false },
  },
)

export type PresetCardVariantProps = VariantProps<typeof presetCardVariants>
