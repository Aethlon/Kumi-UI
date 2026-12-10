import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: spacing for the prompt action row; buttons own surfaces. */
export const promptActionsVariants = cva(
  "flex w-full min-w-0 items-center gap-1.5 text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "",
        compact: "gap-1",
      },
      size: {
        sm: "gap-1",
        md: "",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  }
)

export type PromptActionsVariantProps = VariantProps<typeof promptActionsVariants>
