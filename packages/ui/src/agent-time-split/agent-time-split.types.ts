/* Public types for agent-time-split. AgentTimeBucket stays exported from
   ./agent-time-split.tsx (with the component); this module owns the tone
   union both the component and the tone class map depend on. */

/** Semantic telemetry hue assigned to one time bucket. `muted` is the
 *  deliberately quiet idle tone — never a category signal colour. */
export type AgentTimeSplitTone =
  | "sky"
  | "violet"
  | "amber"
  | "emerald"
  | "cyan"
  | "orange"
  | "rose"
  | "muted"
