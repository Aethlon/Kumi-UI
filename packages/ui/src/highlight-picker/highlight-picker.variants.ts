import { cva, type VariantProps } from "class-variance-authority"

export const highlightPickerVariants = cva(
  "grid w-full gap-2 rounded-lg font-normal text-foreground transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border border-border/35 bg-card p-3",
        quiet: "border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "gap-1.5 text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type HighlightPickerVariantProps = VariantProps<typeof highlightPickerVariants>
