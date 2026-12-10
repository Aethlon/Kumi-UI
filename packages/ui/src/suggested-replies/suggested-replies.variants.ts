import { cva, type VariantProps } from "class-variance-authority"

/* AI suggestion card; quiet drops the chrome for inline use. */
export const suggestedRepliesVariants = cva(
  "flex w-full max-w-full min-w-0 flex-col gap-1 rounded-lg border border-border/35 bg-card shadow-[var(--shadow-surface)] transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-transparent bg-transparent shadow-none",
      },
      size: {
        sm: "p-1.5 text-xs",
        md: "p-2 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SuggestedRepliesVariantProps = VariantProps<typeof suggestedRepliesVariants>
