import { cva, type VariantProps } from "class-variance-authority"

/* Incomplete bubble: matte card, quiet hairline, capped radius. */
export const partialMessageVariants = cva(
  "flex w-full max-w-full min-w-0 flex-col gap-2 rounded-2xl border border-border/35 bg-card px-3.5 py-3 font-normal text-foreground shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        muted: "bg-muted/50",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type PartialMessageVariantProps = VariantProps<typeof partialMessageVariants>
