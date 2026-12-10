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

const ORDER: AgentMode[] = ["ask", "plan", "edit", "agent"]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function AgentModeSelectorDemo() {
  const [mode, setMode] = React.useState<AgentMode>("agent")
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const active = AGENT_MODES.find((item) => item.value === mode)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setMode((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <AgentModeSelector value={mode} onValueChange={setMode} />
      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]" aria-live="polite">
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
