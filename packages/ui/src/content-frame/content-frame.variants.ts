import { cva, type VariantProps } from "class-variance-authority"

export const contentFrameVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        quiet: "border-transparent bg-transparent shadow-none",
        well: "border-border/35 bg-muted/50 shadow-none",
      },
      size: {
        sm: "p-4",
        default: "p-5 sm:p-6",
        lg: "p-6 sm:p-8",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ContentFrameVariantProps = VariantProps<typeof contentFrameVariants>
