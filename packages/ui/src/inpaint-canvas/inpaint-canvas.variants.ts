import { cva, type VariantProps } from "class-variance-authority"

export const inpaintCanvasVariants = cva(
  "group/inpaint-canvas w-full min-w-0 rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)] transition-[border-color,background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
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

export type InpaintCanvasVariantProps = VariantProps<typeof inpaintCanvasVariants>
