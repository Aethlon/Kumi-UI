import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const runControlsBarVariants = cva(
  "flex w-full min-w-0 flex-col gap-3.5 rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground sm:p-4",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent p-0 sm:p-0",
        inset: "border-border/25 bg-muted/35",
      },
      size: { sm: "gap-2.5 text-xs", md: "text-sm", lg: "gap-4 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type RunControlsBarVariantProps = VariantProps<typeof runControlsBarVariants>
