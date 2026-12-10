import type { AgentTimeSplitTone } from "./agent-time-split.types"

/* No cva variant map: agent-time-split renders one fixed surface, so its
   variant concern is the per-category tone class below — the single static
   map the tick strip, bucket dots, legend dots, and total dot all resolve
   through. Add cva exports here when the component grows real variants. */
export const agentTimeSplitToneClass = {
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
  amber: "bg-rx-amber",
  emerald: "bg-rx-emerald",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  rose: "bg-rx-rose",
  muted: "bg-muted-foreground",
} as const satisfies Record<AgentTimeSplitTone, string>
