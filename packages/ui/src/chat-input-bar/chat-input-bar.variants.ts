import { cva, type VariantProps } from "class-variance-authority"

export const chatInputBarVariants = cva(
  "flex w-full min-w-0 items-center gap-2 rounded-2xl border border-border/35 bg-card p-2 transition-[border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-within:border-ring/40",
  {
    variants: {
      variant: {
        default: "shadow-[var(--shadow-surface)]",
        borderless: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "[&_[data-slot=input]]:min-h-11 sm:[&_[data-slot=input]]:min-h-8",
        md: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
)

export type ChatInputBarVariantProps = VariantProps<typeof chatInputBarVariants>
