import * as React from "react"

import {
  AGENT_MODES,
  AgentModeSelector,
  type AgentMode,
} from "@kumi/ui/agent-mode-selector"

const SCOPE: Record<AgentMode, string> = {
  ask: "read · no writes",
  plan: "read · proposes steps",
  edit: "write · one file",
  agent: "read · write · tools",
}

export default function AgentModeSelectorDemo() {
  const [mode, setMode] = React.useState<AgentMode>("agent")
  const active = AGENT_MODES.find((item) => item.value === mode)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <AgentModeSelector value={mode} onValueChange={setMode} />
      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <div key={mode} className="s02-pop-in flex flex-col gap-1.5">
          <p className="flex items-center gap-2 text-sm font-normal text-foreground">
            <span className="text-muted-foreground">{active?.icon}</span>
            {active?.label}
          </p>
          <p className="text-sm font-normal text-muted-foreground">
            {active?.description}
          </p>
        </div>
        <p className="mt-3 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {SCOPE[mode]}
        </p>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Four modes, one active indicator that slides between options. Icons make
        the control readable when the labels are scanned quickly.
      </p>
    </div>
  )
}
