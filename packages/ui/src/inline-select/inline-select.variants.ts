import { cva, type VariantProps } from "class-variance-authority"

export const inlineSelectVariants = cva("flex w-full min-w-0 flex-col gap-1.5", {
  variants: {
    size: {
      sm: "[&_select]:text-xs",
      default: "",
      lg: "[&_select]:text-base",
    },
  },
  defaultVariants: { size: "default" },
})

export type InlineSelectVariantProps = VariantProps<typeof inlineSelectVariants>

export const inlineSelectTriggerVariants = cva(
  "inline-flex min-h-11 w-full min-w-0 touch-manipulation items-center justify-between gap-2 rounded-lg border border-border/35 bg-card px-3 text-left text-sm font-normal text-foreground transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none hover:bg-muted/50 hover:border-border/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "min-h-11 text-xs sm:min-h-8",
        default: "min-h-11 text-sm sm:min-h-9",
        lg: "min-h-11 text-base sm:min-h-10",
      },
    },
    defaultVariants: { size: "default" },
  },
)
