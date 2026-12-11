import { cva, type VariantProps } from "class-variance-authority"

export const chatFooterVariants = cva(
  "flex w-full min-w-0 flex-col gap-1.5 px-3 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "border-t border-border/35 bg-card",
        borderless: "bg-transparent",
      },
      size: {
        sm: "pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        md: "pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]",
      },
    },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export type ChatFooterVariantProps = VariantProps<typeof chatFooterVariants>
