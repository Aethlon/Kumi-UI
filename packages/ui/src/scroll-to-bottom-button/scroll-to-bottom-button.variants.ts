import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte floating surface, hairline ring, no palette utilities. */
export const scrollToBottomButtonVariants = cva(
  "relative shrink-0 shadow-[var(--shadow-card)] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-safe:hover:-translate-y-px motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "shadow-[var(--shadow-surface)]",
      },
      size: {
        sm: "size-10 sm:size-9",
        md: "size-11 sm:size-10",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ScrollToBottomButtonVariantProps = VariantProps<typeof scrollToBottomButtonVariants>
