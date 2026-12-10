import type * as React from "react"

import type { AgentPillStatus } from "../agent-ui"

export interface ParentRunLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  parentName: string
  parentRunId?: string
  parentStatus?: AgentPillStatus
  /** When set, renders a real anchor; otherwise a button that fires `onOpen`. */
  href?: string
  relationLabel?: string
  task?: string
  elapsed?: string
  onOpen?: () => void
}
