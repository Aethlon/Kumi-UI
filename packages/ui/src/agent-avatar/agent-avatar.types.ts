import type * as React from "react"

import type { AgentTone } from "../agent-ui"

export type AgentAvatarStatus =
  | "online"
  | "busy"
  | "running"
  | "idle"
  | "offline"
  | "paused"
  | "error"
  | "complete"

export interface AgentAvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Agent name. Drives initials, the sigil seed and the accessible label. */
  name: string
  /** Optional image source; takes precedence over initials and sigil. */
  src?: string
  /** Accessible name for the image. Defaults to `name`. */
  alt?: string
  /** Fallback / sigil accent. "auto" derives a deterministic hue from `name`. */
  tone?: AgentTone
  /** Render the deterministic pixel sigil instead of initials. @default false */
  sigil?: boolean
  /** Twinkle the sigil while live. */
  active?: boolean
  status?: AgentAvatarStatus
  /** Show the status dot overlay. @default true */
  showStatus?: boolean
}
