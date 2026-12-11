import * as React from "react"
import { CrosshairIcon as Crosshair } from "@kumi/icons"

import { MapView, type MapPin } from "@kumi/ui/map-view"

const PINS: MapPin[] = [
  { id: "p1", label: "North gate", x: 22, y: 28, value: "12.4k", meta: "SECTOR 01", tone: "sky" },
  { id: "p2", label: "Harbor depot", x: 52, y: 46, value: "8.1k", meta: "SECTOR 04", tone: "brand" },
  { id: "p3", label: "Ridge relay", x: 76, y: 68, value: "3.9k", meta: "SECTOR 07", tone: "emerald" },
  { id: "p4", label: "South yard", x: 38, y: 78, value: "5.2k", meta: "SECTOR 09", tone: "amber" },
]

/* Living preview: walks the pin selection every 2.6s. Pauses on hover/focus,
   hands over permanently on the first pin interaction, static under reduced
   motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function MapViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("p2")
  const indexRef = React.useRef(PINS.findIndex((pin) => pin.id === "p2"))
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PINS.length
    setSelectedId(PINS[indexRef.current].id)
  })
  const selected = PINS.find((pin) => pin.id === selectedId)
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <MapView
        pins={PINS}
        selectedId={selectedId}
        onSelect={(id) => {
          loop.handOver()
          setSelectedId(id)
        }}
      />
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <Crosshair size={14} weight="light" aria-hidden="true" />
        {selected
          ? `${selected.label.toUpperCase()} / X ${selected.x} · Y ${selected.y} / ${selected.meta ?? ""}`
          : "NO PIN SELECTED"}
      </p>
    </div>
  )
}

export default MapViewExample
