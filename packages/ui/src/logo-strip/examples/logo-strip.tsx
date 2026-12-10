import * as React from "react"
import { Anchor, Compass, Globe, Lightning, Rocket, Sun } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { LogoStrip } from "@kumi/ui/logo-strip"

const LOGOS = [
  { id: "aethlon", name: "Aethlon", mark: <Globe size={16} weight="light" aria-hidden /> },
  { id: "northwind", name: "Northwind", mark: <Compass size={16} weight="light" aria-hidden /> },
  { id: "helios", name: "Helios", mark: <Sun size={16} weight="light" aria-hidden /> },
  { id: "anchorline", name: "Anchorline", mark: <Anchor size={16} weight="light" aria-hidden /> },
  { id: "orbital", name: "Orbital", mark: <Rocket size={16} weight="light" aria-hidden /> },
  { id: "volt", name: "Volt", mark: <Lightning size={16} weight="light" aria-hidden /> },
]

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

export default function LogoStripDemo() {
  const [framed, setFramed] = React.useState(false)
  const [selectedId, setSelectedId] = React.useState<string | null>("aethlon")
  const loop = useLivingLoop(() => {
    setSelectedId((current) => {
      const index = LOGOS.findIndex((logo) => logo.id === current)
      return LOGOS[(index + 1) % LOGOS.length].id
    })
  })

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={framed ? "default" : "outline"}
          aria-pressed={framed}
          onClick={() => setFramed((value) => !value)}
        >
          Framed band
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Selected / {LOGOS.find((logo) => logo.id === selectedId)?.name ?? "None"}
        </span>
      </div>
      <LogoStrip
        label="Trusted by operators at"
        variant={framed ? "framed" : "default"}
        logos={LOGOS}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </div>
  )
}
