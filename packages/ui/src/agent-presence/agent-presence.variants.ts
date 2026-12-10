import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: connectivity hues are intentionally sparing — brand for
   online, amber only for busy, muted for idle/offline. */
export const agentPresenceVariants = cva(
  "inline-flex min-w-0 items-center gap-2 font-normal transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
  {
    variants: {
      presence: {
        online: "text-foreground",
        idle: "text-muted-foreground",
        busy: "text-foreground",
        offline: "text-muted-foreground",
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
      },
    },
    defaultVariants: { presence: "online", size: "md" },
  },
)

export type AgentPresenceVariantProps = VariantProps<typeof agentPresenceVariants>
