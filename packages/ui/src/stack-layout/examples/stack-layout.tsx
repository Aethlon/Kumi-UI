import { useEffect, useRef, useState } from "react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Button } from "@kumi/ui/button"
import { StackLayout } from "@kumi/ui/stack-layout"

type Gap = "sm" | "default" | "lg"
type Align = "start" | "center" | "stretch"

const GAPS: { value: Gap; label: string }[] = [
  { value: "sm", label: "Tight" },
  { value: "default", label: "Regular" },
  { value: "lg", label: "Loose" },
]

const ROWS = [
  { initials: "MK", name: "Miko Kato", note: "Relay operator" },
  { initials: "JA", name: "Juno Ade", note: "Route planner" },
  { initials: "RP", name: "Ravi Poulsen", note: "Telemetry editor" },
]

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function StackLayoutDemo() {
  const [gap, setGap] = useState<Gap>("default")
  const [align, setAlign] = useState<Align>("stretch")
  const loop = useCalmLoop(() =>
    setGap((current) => GAPS[(GAPS.findIndex((option) => option.value === current) + 1) % GAPS.length].value),
  )

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {GAPS.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={gap === option.value ? "default" : "outline"}
            aria-pressed={gap === option.value}
            onClick={() => setGap(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <Button
          type="button"
          size="sm"
          variant={align === "center" ? "default" : "outline"}
          aria-pressed={align === "center"}
          onClick={() => setAlign((value) => (value === "center" ? "stretch" : "center"))}
        >
          Center rows
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Gap / {gap} · Align / {align}
        </span>
      </div>
      <StackLayout size={gap} align={align} variant="divided">
        {ROWS.map((row) => (
          <div key={row.initials} className="flex min-w-0 items-center gap-2.5 py-1">
            <Avatar>
              <AvatarFallback>{row.initials}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-normal text-foreground">{row.name}</span>
              <span className="truncate text-xs font-normal text-muted-foreground">
                {row.note}
              </span>
            </span>
          </div>
        ))}
      </StackLayout>
    </div>
  )
}
