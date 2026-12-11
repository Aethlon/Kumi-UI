import { cva, type VariantProps } from "class-variance-authority"

export const chatHeaderVariants = cva(
  "flex w-full min-w-0 items-center gap-3 px-4 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-b border-border/35 bg-card",
        borderless: "bg-transparent",
      },
      size: {
        sm: "py-2",
        md: "py-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
)

export type ChatHeaderVariantProps = VariantProps<typeof chatHeaderVariants>
