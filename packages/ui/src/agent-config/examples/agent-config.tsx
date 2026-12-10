import * as React from "react"

import { AgentConfig } from "@kumi/ui/agent-config"
import { Button } from "@kumi/ui/button"

const PRESETS = {
  fast: { model: "spark-4", temperature: 0.2, maxSteps: 6, tools: ["Web search"], label: "FAST" },
  balanced: { model: "auto", temperature: 0.4, maxSteps: 12, tools: ["Web search", "File reads"], label: "BALANCED" },
  deep: { model: "terra-2", temperature: 0.7, maxSteps: 40, tools: ["Web search", "File reads", "Shell", "Browser"], label: "DEEP" },
} as const

type PresetName = keyof typeof PRESETS

export default function AgentConfigDemo() {
  const [preset, setPreset] = React.useState<PresetName>("balanced")
  const active = PRESETS[preset]

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Config preset">
        {(Object.keys(PRESETS) as PresetName[]).map((name) => (
          <Button
            key={name}
            type="button"
            size="sm"
            variant={preset === name ? "default" : "secondary"}
            aria-pressed={preset === name}
            onClick={() => setPreset(name)}
          >
            {PRESETS[name].label}
          </Button>
        ))}
      </div>
      <AgentConfig
        model={active.model}
        temperature={active.temperature}
        maxSteps={active.maxSteps}
        tools={[...active.tools]}
        budget="$2.00 / RUN"
      />
    </div>
  )
}
