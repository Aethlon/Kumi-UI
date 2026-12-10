import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: hairline top rule, matte strip, no bold. `quiet` drops the
   rule when the strip sits inside an already-bordered frame. */
export const frameFooterVariants = cva(
  "flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-border/35 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "bg-muted/40",
        quiet: "border-t-0 bg-transparent",
        card: "bg-card",
      },
      size: {
        sm: "px-3 py-2",
        default: "px-4 py-2.5",
        lg: "px-4 py-3 sm:px-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type FrameFooterVariantProps = VariantProps<typeof frameFooterVariants>
