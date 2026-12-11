import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet text link, chevron nudge on hover via eased tween. */
export const forwardLinkVariants = cva(
  "inline-flex min-h-11 items-center gap-1.5 rounded-md font-normal outline-none transition-[color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-7 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[var(--ease-snappy)] hover:[&_[data-icon=inline-end]]:translate-x-0.5 focus-visible:[&_[data-icon=inline-end]]:translate-x-0.5 active:[&_[data-icon=inline-end]]:translate-x-1",
  {
    variants: {
      variant: {
        default: "text-muted-foreground hover:text-foreground",
        brand: "text-brand hover:text-brand/80",
        quiet: "text-muted-foreground/70 hover:text-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ForwardLinkVariantProps = VariantProps<typeof forwardLinkVariants>
