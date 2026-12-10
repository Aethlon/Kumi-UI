import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const agentActionsVariants = cva(
  "flex flex-wrap items-center gap-1.5 font-normal text-foreground",
  {
    variants: {
      variant: {
        default: "",
        quiet: "text-muted-foreground",
        panel: "rounded-2xl border border-border/35 bg-card p-2 shadow-[var(--shadow-surface)]",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
      align: {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
      },
      orientation: {
        horizontal: "flex-row",
        stacked: "flex-col items-stretch",
      },
    },
    defaultVariants: { variant: "default", size: "md", align: "start", orientation: "horizontal" },
  },
)

export type AgentActionsVariantProps = VariantProps<typeof agentActionsVariants>
