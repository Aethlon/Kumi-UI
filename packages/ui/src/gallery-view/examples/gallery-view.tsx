import * as React from "react"

import { GalleryView, type GalleryItem } from "@kumi/ui/gallery-view"

const ITEMS: GalleryItem[] = [
  { id: "g1", title: "Harbor at dawn", caption: "Ferry terminal, east pier", meta: "IMG_204 · 2.4 MB", tone: "sky" },
  { id: "g2", title: "Greenhouse rows", caption: "North beds, week 12", meta: "IMG_211 · 3.1 MB", tone: "emerald" },
  { id: "g3", title: "Studio wall", caption: "Print proofs pinned", meta: "IMG_218 · 1.8 MB", tone: "amber" },
  { id: "g4", title: "Night depot", caption: "Last shuttle out", meta: "IMG_226 · 2.9 MB", tone: "violet" },
  { id: "g5", title: "Market awnings", caption: "Saturday row", meta: "IMG_231 · 2.2 MB", tone: "orange" },
  { id: "g6", title: "Fog over fields", caption: "Ridge line, 06:40", meta: "IMG_240 · 1.5 MB", tone: "cyan" },
]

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

export function GalleryViewExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("g2")
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % ITEMS.length
    setSelectedId(ITEMS[stageRef.current].id)
  })
  const selected = ITEMS.find((item) => item.id === selectedId)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3" {...loop}>
      <GalleryView items={ITEMS} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected ? selected.title.toUpperCase() : "NONE"}
      </p>
    </div>
  )
}

export default GalleryViewExample
