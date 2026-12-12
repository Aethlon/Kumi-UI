import * as React from "react"

import { Button } from "@kumi/ui/button"

import { EngineGrid, type EngineCell } from "@kumi/ui/engine-grid"

const INITIAL_ENGINES: EngineCell[] = [
  { id: "gpt", name: "GPT-5", status: "online", latencyMs: 240, uptime: "99.9%" },
  { id: "claude", name: "Claude Sonnet", status: "online", latencyMs: 312, uptime: "99.8%" },
  { id: "gemini", name: "Gemini Pro", status: "degraded", latencyMs: 890, uptime: "97.4%" },
  { id: "llama", name: "Llama 4", status: "running", latencyMs: 180, uptime: "99.9%" },
  { id: "mistral", name: "Mistral Large", status: "offline", meta: "Maintenance" },
  { id: "deepseek", name: "DeepSeek R1", status: "online", latencyMs: 265, uptime: "99.6%" },
]

const ROTATABLE_IDS = INITIAL_ENGINES.filter((engine) => engine.id !== "mistral").map(
  (engine) => engine.id,
)

function EngineGridExample() {
  const [engines, setEngines] = React.useState(INITIAL_ENGINES)
  const [simulatedId, setSimulatedId] = React.useState<string | null>(null)
  const [step, setStep] = React.useState(0)

  function simulateTraffic() {
    const nextStep = step + 1
    const targetId = ROTATABLE_IDS[(nextStep - 1) % ROTATABLE_IDS.length]
    const latencyMs = 220 + ((nextStep * 97) % 380)
    setStep(nextStep)
    setSimulatedId(targetId)
    setEngines((current) =>
      current.map((engine) => {
        if (engine.id === simulatedId) {
          return { ...engine, status: "online" as const }
        }
        if (engine.id === targetId) {
          return { ...engine, status: "running" as const, latencyMs }
        }
        return engine
      }),
    )
  }

  function reset() {
    setEngines(INITIAL_ENGINES)
    setSimulatedId(null)
    setStep(0)
  }

  const simulated = engines.find((engine) => engine.id === simulatedId)

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <EngineGrid engines={engines} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={simulateTraffic} className="min-h-11">
          Simulate traffic
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={reset}
          className="min-h-11"
        >
          Reset
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {simulated
          ? `${simulated.name.toUpperCase()} RUNNING · ${simulated.latencyMs ?? 0} MS`
          : "IDLE — SIMULATE TRAFFIC TO ROTATE AN ENGINE"}
      </p>
    </div>
  )
}

export default EngineGridExample
