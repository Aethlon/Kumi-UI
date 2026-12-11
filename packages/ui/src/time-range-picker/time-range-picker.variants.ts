import { cva, type VariantProps } from "class-variance-authority"

export const timeRangePickerVariants = cva(
  "grid w-full gap-2 rounded-lg border border-border/35 bg-card p-3 font-normal text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card p-3",
        quiet: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-1.5 text-xs [&_select]:min-h-11 sm:[&_select]:min-h-7",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type TimeRangePickerVariantProps = VariantProps<typeof timeRangePickerVariants>
