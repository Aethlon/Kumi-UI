import { cva, type VariantProps } from "class-variance-authority"

export const choiceCardVariants = cva(
  "flex min-h-11 w-full cursor-pointer touch-manipulation items-start justify-between gap-3 rounded-2xl border border-border/35 p-4 text-left transition-[transform,background-color,border-color,color,box-shadow] duration-[120ms] ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none active:scale-[0.98] peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default: "bg-card hover:border-border",
        quiet: "bg-transparent hover:bg-accent/60",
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

export type ChoiceCardVariantProps = VariantProps<typeof choiceCardVariants>
