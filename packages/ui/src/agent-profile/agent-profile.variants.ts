import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const agentProfileVariants = cva(
  "flex w-full flex-col gap-3 font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-4",
        panel: "rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]",
        quiet: "bg-transparent p-1",
      },
      size: { sm: "text-xs", md: "text-sm", lg: "text-base" },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type AgentProfileVariantProps = VariantProps<typeof agentProfileVariants>
