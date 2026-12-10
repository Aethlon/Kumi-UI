import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const delegationChainVariants = cva(
  "flex w-full max-w-2xl flex-col gap-3.5 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-surface)]",
        quiet: "bg-transparent",
      },
      size: {
        sm: "p-3 text-xs",
        md: "p-4 text-sm",
        lg: "p-5 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type DelegationChainVariantProps = VariantProps<typeof delegationChainVariants>
