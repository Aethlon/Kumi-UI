import * as React from "react"

import { CheckboxCard } from "../checkbox-card"

const ADDONS = [
  { id: "sso", title: "SSO / SAML", description: "Single sign-on for your team", meta: "+$4" },
  { id: "audit", title: "Audit log", description: "Immutable activity history", meta: "+$2" },
  { id: "support", title: "Priority support", description: "Answers within one hour", meta: "+$9" },
]

const STAGES: string[][] = [["sso"], ["sso", "audit"], ["audit", "support"], []]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function CheckboxCardExample() {
  const [selected, setSelected] = React.useState<string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSelected(STAGES[stageRef.current])
  })
  function toggle(id: string, checked: boolean) {
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((v) => v !== id)))
  }
  return (
    <div {...loop} className="grid w-full max-w-sm gap-2" role="group" aria-label="Add-ons">
      {ADDONS.map((addon) => (
        <CheckboxCard
          key={addon.id}
          title={addon.title}
          description={addon.description}
          meta={addon.meta}
          checked={selected.includes(addon.id)}
          onCheckedChange={(checked) => toggle(addon.id, checked)}
        />
      ))}
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED: {selected.length ? selected.join(", ").toUpperCase() : "NONE"}
      </p>
    </div>
  )
}
