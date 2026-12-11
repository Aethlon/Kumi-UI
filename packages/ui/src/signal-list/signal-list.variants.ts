import { cva, type VariantProps } from "class-variance-authority"

export const signalListVariants = cva(
  "w-full min-w-0 divide-y divide-border/25 overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-background",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const signalListRowVariants = cva(
  "flex w-full min-w-0 items-center gap-3 px-3 py-2.5 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none pointer-coarse:min-h-11 focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      selected: {
        true: "bg-accent",
        false: "hover:bg-accent/60 active:bg-accent",
      },
    },
    defaultVariants: { selected: false },
  },
)

export type SignalListVariantProps = VariantProps<typeof signalListVariants>
export type SignalListRowVariantProps = VariantProps<typeof signalListRowVariants>
