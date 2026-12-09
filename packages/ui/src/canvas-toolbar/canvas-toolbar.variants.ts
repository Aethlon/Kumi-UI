import { cva, type VariantProps } from "class-variance-authority"

export const canvasToolbarVariants = cva(
  "w-full min-w-0 rounded-xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-surface)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        default: "px-2 py-1.5",
        sm: "px-1.5 py-1",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type CanvasToolbarVariantProps = VariantProps<typeof canvasToolbarVariants>
