import * as React from "react"

import { DelegatePicker, type DelegatePickerAgent } from "@kumi/ui/delegate-picker"

const AGENTS: DelegatePickerAgent[] = [
  { id: "builder", name: "Builder", role: "Implementation", description: "Writes and refactors code", status: "running" },
  { id: "reviewer", name: "Reviewer", role: "Validation", description: "Checks diffs and tests", status: "idle" },
  { id: "scribe", name: "Scribe", role: "Docs", description: "Writes guides and changelogs", status: "done" },
  { id: "scout", name: "Scout", role: "Research", description: "Busy on a long sweep", status: "running", available: false },
]

export default function DelegatePickerExample() {
  const [step, setStep] = React.useState(0)
  const [chosen, setChosen] = React.useState<DelegatePickerAgent | null>(null)
  const [handoff, setHandoff] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (handoff || chosen || paused) return
    if (typeof window === "undefined" || !window.matchMedia) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => setStep((value) => (value + 1) % AGENTS.length), 2600)
    return () => window.clearInterval(timer)
  }, [handoff, chosen, paused])

  const selected = chosen ?? (AGENTS[step] as DelegatePickerAgent)

  return (
    <div
      className="flex w-full flex-col gap-3"
      onPointerDown={() => setHandoff(true)}
      onKeyDown={() => setHandoff(true)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <DelegatePicker agents={AGENTS} value={selected.id} onChange={setChosen} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        DELEGATE / {selected.name.toUpperCase()} · {selected.role.toUpperCase()}
      </p>
    </div>
  )
}
