import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: information cards in a 1→2 column grid, hairline /35. */
export const agentCardGridVariants = cva(
  "grid w-full min-w-0 grid-cols-1 gap-3 font-normal sm:grid-cols-2",
  {
    variants: {
      variant: {
        default: "",
        plain: "[&_[data-slot=agent-card-grid-card]]:border-transparent [&_[data-slot=agent-card-grid-card]]:bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  },
)

export const agentCardGridCardVariants = cva(
  "flex h-full min-w-0 flex-col gap-2.5 rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      state: {
        default: "hover:bg-accent/25",
        selected: "bg-accent/35 ring-1 ring-border/35",
      },
    },
    defaultVariants: { state: "default" },
  },
)

export type AgentCardGridVariantProps = VariantProps<typeof agentCardGridVariants>
export type AgentCardGridCardVariantProps = VariantProps<typeof agentCardGridCardVariants>
