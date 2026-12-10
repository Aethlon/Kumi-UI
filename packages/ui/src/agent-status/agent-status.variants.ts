import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: the pill/dot treatments come from the shared primitives;
   this map owns the wrapper's size and text scale. */
export const agentStatusVariants = cva(
  "inline-flex shrink-0 items-center font-normal transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      display: {
        pill: "",
        dot: "",
        inline: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { display: "pill", size: "md" },
  },
)

export type AgentStatusVariantProps = VariantProps<typeof agentStatusVariants>
