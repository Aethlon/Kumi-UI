import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: matte panel, hairline /35, quiet hover wells, no bold. */
export const agentListVariants = cva(
  "flex w-full min-w-0 flex-col gap-1 font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-2xl border border-border/35 bg-card p-2",
        plain: "border-transparent bg-transparent p-0",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export const agentListRowVariants = cva(
  "flex w-full min-w-0 items-center gap-2.5 rounded-lg px-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none pointer-coarse:min-h-11",
  {
    variants: {
      size: {
        sm: "py-1.5",
        md: "py-2",
      },
      state: {
        default: "hover:bg-accent/60 hover:text-foreground",
        selected: "bg-accent/70 text-foreground",
      },
      interactive: {
        true: "cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.995] active:bg-accent motion-reduce:active:scale-100",
        false: "",
      },
    },
    defaultVariants: { size: "md", state: "default", interactive: false },
  },
)

export type AgentListVariantProps = VariantProps<typeof agentListVariants>
export type AgentListRowVariantProps = VariantProps<typeof agentListRowVariants>
