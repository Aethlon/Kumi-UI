import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentSettings, type AgentSettingsValues } from "@kumi/ui/agent-settings"

const SCENES: AgentSettingsValues[] = [
  { model: "auto", temperature: 0.4, maxSteps: 12, autoApproveTools: false, streaming: true },
  { model: "spark-4", temperature: 0.8, maxSteps: 24, autoApproveTools: true, streaming: true },
  { model: "terra-2", temperature: 0.2, maxSteps: 6, autoApproveTools: false, streaming: false },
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

export default function AgentSettingsDemo() {
  const { step, handOver, holdProps } = useLivingLoop(SCENES.length)
  const [manual, setManual] = React.useState<AgentSettingsValues | null>(null)
  const [saved, setSaved] = React.useState("none")
  const values = manual ?? SCENES[step] ?? SCENES[0]!

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <AgentSettings
        value={values}
        onChange={(next) => setManual(next)}
        onSave={(next) => setSaved(`${next.model}-${next.maxSteps}`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {values.model.toUpperCase()} · T {values.temperature.toFixed(1)} · {values.maxSteps} STEPS ·{" "}
        {values.autoApproveTools ? "AUTO-APPROVE ON" : "AUTO-APPROVE OFF"} · SAVED / {saved.toUpperCase()}
      </p>
    </div>
  )
}
