import { cva, type VariantProps } from "class-variance-authority"

export const radioCardVariants = cva(
  "flex w-full min-h-11 cursor-pointer touch-manipulation items-start gap-3 rounded-2xl border border-border/35 p-4 text-left transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:ring-3 focus-within:ring-ring/50 active:scale-[0.99]",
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

export type RadioCardVariantProps = VariantProps<typeof radioCardVariants>
