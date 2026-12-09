import { cva, type VariantProps } from "class-variance-authority"

export const canvasFrameVariants = cva(
  "w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card",
        plain: "border-transparent bg-transparent shadow-none",
      },
      size: {
        default: "p-3 sm:p-4",
        sm: "p-2.5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export const canvasFrameSurfaceVariants = cva(
  "relative w-full min-w-0 overflow-hidden rounded-lg border border-border/35 bg-background shadow-[var(--shadow-surface)]",
  {
    variants: {
      aspect: {
        "16/9": "aspect-[16/9]",
        "4/3": "aspect-[4/3]",
        "1/1": "aspect-square",
        "9/16": "aspect-[9/16]",
      },
    },
    defaultVariants: { aspect: "16/9" },
  },
)

export type CanvasFrameVariantProps = VariantProps<typeof canvasFrameVariants>
export type CanvasFrameSurfaceVariantProps = VariantProps<typeof canvasFrameSurfaceVariants>
