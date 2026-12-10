import { cva, type VariantProps } from "class-variance-authority"

export const planPickerVariants = cva(
  "grid w-full gap-3 font-normal transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: { default: "", quiet: "text-muted-foreground" },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type PlanPickerVariantProps = VariantProps<typeof planPickerVariants>

export const planPickerCardVariants = cva(
  "grid w-full cursor-pointer content-start gap-2 rounded-2xl border border-border/35 bg-card p-4 text-left transition-[background-color,border-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:border-border",
  {
    variants: {
      selected: {
        true: "border-brand bg-brand/5 ring-1 ring-brand/40 hover:border-brand",
        false: "",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type PlanPickerCardVariantProps = VariantProps<typeof planPickerCardVariants>
