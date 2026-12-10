import * as React from "react"

import { ParameterInput, type ParameterDefinition } from "@kumi/ui/parameter-input"
import { Button } from "@kumi/ui/button"

const DEFINITIONS: ParameterDefinition[] = [
  { name: "model", label: "Model", type: "string", required: true, placeholder: "kumi-1", description: "Model identifier sent with the run." },
  { name: "temperature", label: "Temperature", type: "number", placeholder: "0.7" },
  { name: "stream", label: "Stream tokens", type: "boolean", defaultValue: "true" },
  {
    name: "reasoning",
    label: "Reasoning",
    type: "select",
    options: [{ value: "fast", label: "Fast" }, { value: "deep", label: "Deep" }],
  },
]

/* Living example: the settled parameter set fills up one field at a time
   every 2.6s, so the printed count and the progress meter tween together.
   Pauses on hover/focus, hands over on interaction, static under reduced motion. */
const FRAMES: Record<string, string>[] = [
  {},
  { model: "kumi-1" },
  { model: "kumi-1", temperature: "0.7" },
  { model: "kumi-1", temperature: "0.7", stream: "true" },
  { model: "kumi-1", temperature: "0.2", stream: "true", reasoning: "deep" },
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

export default function ParameterInputDemo() {
  const [value, setValue] = React.useState<Record<string, string>>({ model: "kumi-1" })
  const [disabled, setDisabled] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(1)

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver || disabled) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setValue(FRAMES[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, disabled])

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="grid w-full max-w-lg gap-3"
    >
      <ParameterInput label="Run parameters" parameters={DEFINITIONS} value={value} onValueChange={setValue} disabled={disabled} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable parameters" : "Disable parameters"}
        </Button>
        <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={() => setValue({ model: "kumi-1", stream: "true" })}>
          Reset values
        </Button>
      </div>
      <pre className="overflow-x-auto rounded-lg border border-border/35 bg-background px-3 py-2 font-dotmatrix text-xs break-words whitespace-pre-wrap text-muted-foreground">
        {JSON.stringify(value, null, 2)}
      </pre>
    </div>
  )
}
