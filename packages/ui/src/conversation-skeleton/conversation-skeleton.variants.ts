import { cva, type VariantProps } from "class-variance-authority"

/* Whole-thread placeholder well; quiet drops the chrome. */
export const conversationSkeletonVariants = cva(
  "flex w-full max-w-full min-w-0 flex-col rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none motion-safe:s02-dialog-in",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "gap-3 p-3",
        md: "gap-4 p-4",
        lg: "gap-5 p-5",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ConversationSkeletonVariantProps = VariantProps<typeof conversationSkeletonVariants>
