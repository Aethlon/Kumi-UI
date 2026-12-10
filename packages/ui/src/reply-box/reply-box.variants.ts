import { cva, type VariantProps } from "class-variance-authority"

export const replyBoxVariants = cva(
  "w-full min-w-0 rounded-2xl border text-sm font-normal text-foreground transition-[background-color,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-within:border-foreground/25",
  {
    variants: {
      variant: {
        default: "border-border/35 bg-card shadow-[var(--shadow-card)]",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: { sm: "p-2 text-xs", md: "p-3 text-sm" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ReplyBoxVariantProps = VariantProps<typeof replyBoxVariants>
