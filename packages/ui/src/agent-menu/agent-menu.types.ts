import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface AgentMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface AgentMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Agent the menu acts on; used in the header and trigger label. */
  agentName?: string
  /** When set and no custom items are given, Pause/Resume follows this status. */
  status?: AgentPillStatus
  /** Custom entries. Defaults: pause/resume, restart, duplicate, inspect, export, stop. */
  items?: AgentMenuItem[]
  /** Trigger text. Defaults to the agent name, or "Agent" with an icon-only trigger. */
  triggerLabel?: React.ReactNode
  /** Render an icon-only (dots) trigger with no visible text. */
  iconOnly?: boolean
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: AgentMenuItem) => void
}
