import * as React from "react"

import { TemplatePicker } from "@kumi/ui/template-picker"

const CYCLE = ["release", "incident", "welcome", "retro"]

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

/* Living example: selection advances every 2.6s so the badge, tile and
   preview tween along, pauses on hover/focus, and hands over for good on
   the first pointer/key press. Reduced motion pins the first template. */
export function TemplatePickerExample() {
  const [selectedId, setSelectedId] = React.useState("release")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const next = (CYCLE.indexOf(current) + 1) % CYCLE.length
        return CYCLE[next]
      })
    }, 2600)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  return (
    <div
      data-living={reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="w-full max-w-xl"
    >
      <TemplatePicker label="Start from a template" value={selectedId} onValueChange={setSelectedId} />
    </div>
  )
}

export default TemplatePickerExample
