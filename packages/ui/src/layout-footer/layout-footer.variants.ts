import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: page contentinfo footer. A single top hairline over a
   transparent page fill - unlike the FrameFooter instrument strip it
   carries no muted fill by default, because the page ends here. */
export const layoutFooterVariants = cva(
  "s02-list-in flex min-w-0 flex-wrap items-center justify-between gap-2 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-t border-border/35 bg-transparent",
        quiet: "bg-transparent",
        muted: "border-t border-border/35 bg-muted/30",
      },
      size: {
        sm: "px-3 py-2",
        default: "px-4 py-3 sm:px-6",
        lg: "px-4 py-4 sm:px-6 sm:py-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type LayoutFooterVariantProps = VariantProps<typeof layoutFooterVariants>
