import * as React from "react"

import { AgentConfig } from "@kumi/ui/agent-config"
import { Button } from "@kumi/ui/button"

const PRESETS = {
  fast: { model: "spark-4", temperature: 0.2, maxSteps: 6, tools: ["Web search"], label: "FAST" },
  balanced: { model: "auto", temperature: 0.4, maxSteps: 12, tools: ["Web search", "File reads"], label: "BALANCED" },
  deep: { model: "terra-2", temperature: 0.7, maxSteps: 40, tools: ["Web search", "File reads", "Shell", "Browser"], label: "DEEP" },
} as const

type PresetName = keyof typeof PRESETS
const PRESET_ORDER = Object.keys(PRESETS) as PresetName[]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentConfigDemo() {
  const [preset, setPreset] = React.useState<PresetName>("balanced")
  const active = PRESETS[preset]
  const loop = useLivingLoop(() =>
    setPreset((current) => PRESET_ORDER[(PRESET_ORDER.indexOf(current) + 1) % PRESET_ORDER.length]),
  )

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Config preset">
        {PRESET_ORDER.map((name) => (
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
