import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const agentFleetItemVariants = cva(
  "flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left font-normal transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none",
  {
    variants: {
      variant: {
        default: "hover:bg-muted/50",
        muted: "bg-muted/40 hover:bg-muted/70",
        quiet: "hover:text-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
      selected: {
        true: "bg-muted/80 shadow-[var(--shadow-surface)]",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "md", selected: false },
  },
)

export type AgentFleetItemVariantProps = VariantProps<typeof agentFleetItemVariants>
