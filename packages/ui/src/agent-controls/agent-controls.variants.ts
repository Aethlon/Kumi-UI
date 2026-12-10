import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const agentControlsVariants = cva(
  "flex w-full flex-wrap items-center gap-2 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-3",
        panel: "rounded-2xl border border-border/35 bg-card p-3 shadow-[var(--shadow-surface)]",
        quiet: "bg-transparent p-1",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AgentControlsVariantProps = VariantProps<typeof agentControlsVariants>
