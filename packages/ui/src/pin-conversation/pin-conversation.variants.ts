import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: quiet inline wrapper; button variants carry the state. */
export const pinConversationVariants = cva(
  "inline-flex min-w-0 items-center gap-1.5 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type PinConversationVariantProps = VariantProps<typeof pinConversationVariants>
