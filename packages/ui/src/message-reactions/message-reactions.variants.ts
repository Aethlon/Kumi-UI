import { cva, type VariantProps } from "class-variance-authority"

/* Reaction chip row plus per-chip active styling. */
export const messageReactionsVariants = cva("flex flex-wrap items-center gap-1.5", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export const messageReactionChipVariants = cva(
  "inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border px-2 text-sm font-normal transition-[background-color,color,border-color,transform] duration-[120ms] ease-[var(--ease-snappy)] outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50 sm:min-h-7 [&_svg]:size-3.5",
  {
    variants: {
      active: {
        true: "border-brand/40 bg-brand/10 text-brand hover:bg-brand/15",
        false: "border-border/35 bg-muted/50 text-muted-foreground hover:bg-accent hover:text-foreground",
      },
      size: {
        sm: "h-6 min-h-10 px-1.5 text-xs sm:min-h-6",
        md: "",
      },
    },
    defaultVariants: { active: false, size: "md" },
  },
)

export type MessageReactionsVariantProps = VariantProps<typeof messageReactionsVariants>
export type MessageReactionChipVariantProps = VariantProps<typeof messageReactionChipVariants>
