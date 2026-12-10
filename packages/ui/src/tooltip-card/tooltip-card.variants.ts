import { cva, type VariantProps } from "class-variance-authority"

/* Applied to the inline wrapper; card motion comes from the Popover primitive. */
export const tooltipCardVariants = cva("inline-flex max-w-full items-center font-normal", {
  variants: {
    variant: {
      default: "",
      quiet: "text-muted-foreground",
      panel: "rounded-2xl border border-border/35 bg-card p-1 shadow-[var(--shadow-surface)]",
    },
    size: { sm: "text-xs", md: "text-sm", lg: "text-sm" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type TooltipCardVariantProps = VariantProps<typeof tooltipCardVariants>
