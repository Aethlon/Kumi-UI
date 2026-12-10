import { cva, type VariantProps } from "class-variance-authority"

export const canvasBoardVariants = cva(
  "flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/35 bg-background text-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-background",
        quiet: "border-transparent bg-transparent shadow-none",
        framed: "border-border/35 bg-card",
      },
      size: {
        sm: "min-h-48 p-2.5",
        default: "min-h-64 p-3 sm:p-4",
        lg: "min-h-80 p-3 sm:p-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CanvasBoardVariantProps = VariantProps<typeof canvasBoardVariants>
