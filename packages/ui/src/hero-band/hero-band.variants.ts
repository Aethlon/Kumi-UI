import { cva, type VariantProps } from "class-variance-authority"

export const heroBandVariants = cva(
  "w-full min-w-0 text-foreground transition-[border-color,background-color] duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "border-y border-border/35 bg-muted/50",
        card: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        plain: "border-transparent bg-transparent",
      },
      size: {
        sm: "px-4 py-6 sm:px-6 sm:py-8",
        default: "px-4 py-10 sm:px-6 sm:py-14",
        lg: "px-4 py-12 sm:px-8 sm:py-20",
      },
      align: {
        left: "",
        center: "",
      },
    },
    defaultVariants: { variant: "default", size: "default", align: "left" },
  },
)

export type HeroBandVariantProps = VariantProps<typeof heroBandVariants>
