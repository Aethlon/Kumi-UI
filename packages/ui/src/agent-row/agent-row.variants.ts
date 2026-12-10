import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: dense matte row, hairline /35 when boxed, no bold. */
export const agentRowVariants = cva(
  "flex min-w-0 items-center gap-2.5 font-normal text-foreground transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "rounded-xl border border-border/35 bg-card px-2.5 hover:border-border/55",
        plain: "border-transparent bg-transparent px-1",
      },
      size: {
        sm: "py-1.5 text-xs",
        md: "py-2 text-sm",
        lg: "py-2.5 text-sm",
      },
      state: {
        default: "",
        selected: "bg-accent/70",
      },
    },
    defaultVariants: { variant: "default", size: "md", state: "default" },
  },
)

export const agentRowMainVariants = cva(
  "flex min-w-0 flex-1 items-center gap-2.5 text-left transition-[background-color,color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      interactive: {
        true: "min-h-11 cursor-pointer rounded-md active:scale-[0.995] active:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:min-h-0",
        false: "",
      },
    },
    defaultVariants: { interactive: false },
  },
)

export type AgentRowVariantProps = VariantProps<typeof agentRowVariants>
export type AgentRowMainVariantProps = VariantProps<typeof agentRowMainVariants>
