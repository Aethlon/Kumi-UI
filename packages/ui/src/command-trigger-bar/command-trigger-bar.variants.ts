import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const commandTriggerBarVariants = cva(
  "inline-flex min-h-11 w-full max-w-md items-center gap-2 rounded-lg border border-border/35 bg-card px-3 font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] active:bg-accent motion-reduce:transition-none motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none hover:bg-muted",
        panel: "rounded-2xl",
      },
      size: { sm: "h-8 text-xs", md: "h-10 text-sm", lg: "h-11 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type CommandTriggerBarVariantProps = VariantProps<typeof commandTriggerBarVariants>
