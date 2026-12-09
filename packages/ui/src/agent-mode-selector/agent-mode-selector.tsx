import {
  ChatCircle,
  MapTrifold,
  PencilSimple,
  Robot,
} from "@phosphor-icons/react"
import type { ReactNode } from "react"

import { cn } from "@kumi/utils"

import { SegmentedControl } from "../segmented-control/segmented-control"

type AgentMode = "ask" | "plan" | "edit" | "agent"

const MODES: {
  value: AgentMode
  label: string
  description: string
  icon: ReactNode
}[] = [
  {
    value: "ask",
    label: "Ask",
    description: "Answer from context, no changes",
    icon: <ChatCircle weight="light" />,
  },
  {
    value: "plan",
    label: "Plan",
    description: "Outline the steps before acting",
    icon: <MapTrifold weight="light" />,
  },
  {
    value: "edit",
    label: "Edit",
    description: "Change files one at a time",
    icon: <PencilSimple weight="light" />,
  },
  {
    value: "agent",
    label: "Agent",
    description: "Run tools and finish the task",
    icon: <Robot weight="light" />,
  },
]

function AgentModeSelector({
  value,
  defaultValue = "agent",
  onValueChange,
  className,
}: {
  value?: AgentMode
  defaultValue?: AgentMode
  onValueChange?: (mode: AgentMode) => void
  className?: string
}) {
  return (
    <div
      data-slot="agent-mode-selector"
      role="group"
      aria-label="Agent mode"
      className={cn("w-fit max-w-full min-w-0", className)}
    >
      <SegmentedControl
        options={MODES.map(({ value: mode, label, icon }) => ({
          value: mode,
          label,
          icon,
        }))}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(next) => onValueChange?.(next as AgentMode)}
        size="sm"
      />
    </div>
  )
}

export { AgentModeSelector, MODES as AGENT_MODES }
export type { AgentMode }
