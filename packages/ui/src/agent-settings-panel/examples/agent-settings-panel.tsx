import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentSettingsPanel, type AgentSettings } from "@kumi/ui/agent-settings-panel"

const TOOLS = ["Web search", "File reads", "Shell", "Browser", "Code edits", "Database"]

const SCENES: AgentSettings[] = [
  { name: "Support triage", temperature: 0.3, maxSteps: 16, tools: ["Web search", "Shell"] },
  { name: "Release copilot", temperature: 0.7, maxSteps: 8, tools: ["Code edits", "Database", "Browser"] },
  { name: "Incident scribe", temperature: 0.2, maxSteps: 24, tools: ["File reads"] },
]

function useLivingLoop(length: number, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)

  React.useEffect(() => {
    if (engaged || held || reduceMotion || length <= 1) return
    const id = window.setInterval(() => setStep((current) => (current + 1) % length), intervalMs)
    return () => window.clearInterval(id)
  }, [engaged, held, reduceMotion, length, intervalMs])

  return {
    step,
    handOver: () => setEngaged(true),
    holdProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  }
}

export default function AgentSettingsPanelDemo() {
  const { step, handOver, holdProps } = useLivingLoop(SCENES.length)
  const [manual, setManual] = React.useState<AgentSettings | null>(null)
  const [saved, setSaved] = React.useState("none")
  const settings = manual ?? SCENES[step] ?? SCENES[0]!

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <AgentSettingsPanel
        settings={settings}
        onSettingsChange={setManual}
        tools={TOOLS}
        onSave={(next) => setSaved(`${next.name} · ${next.tools.length} tools`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Saved / {saved}
      </p>
    </div>
  )
}
