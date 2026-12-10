import { useEffect, useRef, useState } from "react"
import { Stack } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@kumi/ui/avatar"
import { Button } from "@kumi/ui/button"
import { SurfaceWell } from "@kumi/ui/surface-well"

type Tone = "default" | "deep" | "accent"

const TONES: { value: Tone; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "deep", label: "Deep" },
  { value: "accent", label: "Accent" },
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

export default function SurfaceWellDemo() {
  const [tone, setTone] = useState<Tone>("default")
  const loop = useCalmLoop(() =>
    setTone((current) => TONES[(TONES.findIndex((option) => option.value === current) + 1) % TONES.length].value),
  )

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {TONES.map((option) => (
          <Button
            key={option.value}
            type="button"
            size="sm"
            variant={tone === option.value ? "default" : "outline"}
            aria-pressed={tone === option.value}
            onClick={() => setTone(option.value)}
          >
            {option.label}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Tone / {tone}
        </span>
      </div>
      <SurfaceWell
        variant={tone}
        active
        icon={<Stack size={16} weight="light" aria-hidden />}
        label="Relay group"
        meta="INLET 02"
        footer={
          <span className="font-dotmatrix text-xs text-muted-foreground">GROUP / A-01</span>
        }
      >
        <div className="flex items-center gap-2.5">
          <Avatar>
            <AvatarFallback>MK</AvatarFallback>
          </Avatar>
          <span className="min-w-0 text-sm font-normal text-foreground">
            Secondary telemetry sits quietly inside the well.
          </span>
        </div>
      </SurfaceWell>
    </div>
  )
}
