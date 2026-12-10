import { cva, type VariantProps } from "class-variance-authority"

export const mentionComposerVariants = cva(
  "flex w-full min-w-0 flex-col gap-2.5 rounded-2xl border border-border/35 bg-card p-3 text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none sm:p-4",
  {
    variants: {
      variant: {
        default: "",
        quiet: "border-border/25 bg-background",
      },
      size: {
        sm: "gap-2 text-sm",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type MentionComposerVariantProps = VariantProps<typeof mentionComposerVariants>
