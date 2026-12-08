import { SegmentedControl } from "../segmented-control/segmented-control"

type AgentMode = "ask" | "plan" | "edit" | "agent"

const MODES: { value: AgentMode; label: string }[] = [
  { value: "ask", label: "Ask" },
  { value: "plan", label: "Plan" },
  { value: "edit", label: "Edit" },
  { value: "agent", label: "Agent" },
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
    <SegmentedControl
      data-slot="agent-mode-selector"
      options={MODES}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next as AgentMode)}
      className={className}
      size="sm"
    />
  )
}

export { AgentModeSelector }
export type { AgentMode }
