import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const parentRunLinkVariants = cva(
  "group inline-flex min-h-11 w-full max-w-full items-center gap-2.5 rounded-lg px-2.5 py-2 font-normal text-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card hover:bg-muted/50",
        quiet: "bg-transparent hover:bg-muted/40",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ParentRunLinkVariantProps = VariantProps<typeof parentRunLinkVariants>
