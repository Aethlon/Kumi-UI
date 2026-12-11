import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const searchTriggerVariants = cva(
  "inline-flex w-full max-w-sm items-center gap-2 rounded-lg border border-border/35 bg-card px-3 font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none hover:bg-muted",
        panel: "rounded-2xl",
      },
      size: {
        sm: "min-h-11 text-xs sm:min-h-8",
        md: "min-h-11 text-sm sm:min-h-9",
        lg: "min-h-11 text-sm sm:min-h-10",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SearchTriggerVariantProps = VariantProps<typeof searchTriggerVariants>
