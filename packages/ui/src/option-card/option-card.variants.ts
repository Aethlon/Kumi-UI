import { cva, type VariantProps } from "class-variance-authority"

export const optionCardVariants = cva(
  "h-auto min-h-11 w-full touch-manipulation justify-start gap-3 rounded-2xl border border-border/35 p-4 text-left whitespace-normal transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-invalid:ring-3 aria-invalid:ring-destructive/20",
  {
    variants: {
      variant: {
        default: "hover:bg-accent/60",
        quiet: "border-transparent bg-transparent hover:bg-accent/60",
      },
      size: { sm: "p-3", md: "p-4" },
      selected: {
        true: "border-brand bg-brand/5 ring-1 ring-brand/40",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", selected: false },
  },
)

export type OptionCardVariantProps = VariantProps<typeof optionCardVariants>
