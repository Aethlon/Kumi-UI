import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no hex, no bold. */
export const agentRosterItemVariants = cva(
  "flex w-full min-w-0 items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left font-normal outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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

export type AgentRosterItemVariantProps = VariantProps<typeof agentRosterItemVariants>
