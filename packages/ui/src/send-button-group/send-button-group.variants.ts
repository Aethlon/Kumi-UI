import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no bold. */
export const sendButtonGroupVariants = cva(
  "relative inline-flex font-normal text-foreground transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-lg border border-border/35 bg-card p-0.5",
        quiet: "rounded-lg border border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type SendButtonGroupVariantProps = VariantProps<typeof sendButtonGroupVariants>
