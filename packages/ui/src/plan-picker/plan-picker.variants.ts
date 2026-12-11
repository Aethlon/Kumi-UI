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
  "grid min-h-11 w-full cursor-pointer touch-manipulation content-start gap-2 rounded-2xl border border-border/35 bg-card p-4 text-left transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] hover:border-border focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 active:scale-[0.99] motion-reduce:transition-none",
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
