import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const anchorNavVariants = cva(
  "inline-flex max-w-full items-center overflow-x-auto font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        panel: "rounded-2xl border border-border/35 bg-card p-1.5 shadow-[var(--shadow-surface)]",
        quiet: "text-muted-foreground",
      },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AnchorNavVariantProps = VariantProps<typeof anchorNavVariants>
