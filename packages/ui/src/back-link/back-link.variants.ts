import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet text link, chevron nudge on hover via eased tween. */
export const backLinkVariants = cva(
  "-mx-1 inline-flex min-h-6 min-w-6 items-center gap-1.5 rounded-md px-1 font-normal outline-none transition-[color,transform,background-color] duration-200 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 pointer-coarse:min-w-11 hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:underline focus-visible:underline-offset-4 active:bg-accent/60 motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-[var(--ease-snappy)] hover:[&_[data-icon=inline-start]]:-translate-x-0.5",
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

export type BackLinkVariantProps = VariantProps<typeof backLinkVariants>
