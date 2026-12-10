import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: spacing/tone for the action row; the buttons own their surfaces. */
export const composerActionsVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
      },
      size: {
        sm: "gap-1",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type ComposerActionsVariantProps = VariantProps<typeof composerActionsVariants>
