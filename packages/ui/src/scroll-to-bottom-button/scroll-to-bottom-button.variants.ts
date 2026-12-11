import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte floating surface, hairline ring, no palette utilities. */
export const scrollToBottomButtonVariants = cva(
  "relative shrink-0 shadow-[var(--shadow-card)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-px active:scale-[0.98] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "shadow-[var(--shadow-surface)]",
      },
      size: {
        sm: "size-11 touch-manipulation sm:size-9",
        md: "size-11 touch-manipulation sm:size-10",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ScrollToBottomButtonVariantProps = VariantProps<typeof scrollToBottomButtonVariants>
