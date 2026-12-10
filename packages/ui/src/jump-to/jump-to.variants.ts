import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const jumpToVariants = cva(
  "inline-flex max-w-full flex-col gap-1.5 font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        panel: "rounded-2xl border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)]",
        quiet: "text-muted-foreground",
      },
      size: { sm: "text-xs", md: "text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type JumpToVariantProps = VariantProps<typeof jumpToVariants>
