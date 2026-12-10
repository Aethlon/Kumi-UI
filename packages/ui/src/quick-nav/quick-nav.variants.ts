import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const quickNavVariants = cva(
  "inline-flex max-w-full font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        panel: "rounded-2xl border border-border/35 bg-card px-2 py-1.5 shadow-[var(--shadow-surface)]",
        quiet: "text-muted-foreground",
      },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type QuickNavVariantProps = VariantProps<typeof quickNavVariants>
