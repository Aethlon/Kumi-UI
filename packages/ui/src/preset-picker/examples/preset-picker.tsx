import * as React from "react"

import { PresetPicker } from "@kumi/ui/preset-picker"

const CYCLE = ["calm", "focus", "vivid", "print"]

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

/* Living example: the selected preset advances every 2.8s so the check, the
   settings reveal and the summary badge move together. Pauses on hover/focus,
   hands over on interaction, and stays static under reduced motion. */
export function PresetPickerExample() {
  const [selectedId, setSelectedId] = React.useState("calm")
  const [applied, setApplied] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      setSelectedId((current) => CYCLE[(CYCLE.indexOf(current) + 1) % CYCLE.length])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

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
      className="flex w-full max-w-xl flex-col gap-4"
    >
      <PresetPicker
        label="Pick a preset"
        value={selectedId}
        onValueChange={setSelectedId}
        onPresetApply={(preset) => setApplied(`Applied: ${preset.label}`)}
      />
      {applied ? (
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {applied}
        </p>
      ) : null}
      <PresetPicker label="Disabled" disabled />
    </div>
  )
}

export default PresetPickerExample
