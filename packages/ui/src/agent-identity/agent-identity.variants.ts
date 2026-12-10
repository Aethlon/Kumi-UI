import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte row, quiet hairline when boxed, no bold. */
export const agentIdentityVariants = cva(
  "flex min-w-0 items-center gap-2.5 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-xl border border-border/35 bg-card px-3 py-2.5",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { variant: "plain", size: "md" },
  },
)

export type AgentIdentityVariantProps = VariantProps<typeof agentIdentityVariants>
