import * as React from "react"

import { Artboard } from "@kumi/ui/artboard"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "default" | "sm"
  rulers: boolean
  disabled: boolean
}

/* Living preview: a calm autoplay of the zoom state. It pauses on hover/focus,
   hands over permanently on the first user interaction, and stays static
   under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const ZOOMS = [100, 125, 75, 100] as const

export default function ArtboardDemo() {
  const v = useDemoValues<Values>("artboard")
  const [zoom, setZoom] = React.useState<number>(100)
  const loop = useLivingLoop(() =>
    setZoom((value) => {
      const index = ZOOMS.indexOf(value as (typeof ZOOMS)[number])
      return ZOOMS[(index + 1) % ZOOMS.length] ?? 100
    }),
  )

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-col gap-3">
      <Artboard
        title="Frame 01 — Harbour dawn"
        dimensions="1920 × 1080"
        size={v.size}
        rulers={v.rulers}
        disabled={v.disabled}
        zoom={zoom}
        onZoomChange={setZoom}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-accent">
          <span className="absolute top-[14%] right-[16%] size-[16%] rounded-full bg-rx-amber/75" />
          <span className="absolute top-[24%] left-[12%] size-[10%] rounded-full bg-rx-sky/50" />
          <span className="absolute bottom-0 left-[-8%] h-[44%] w-[68%] rounded-t-full bg-muted" />
          <span className="absolute right-[-5%] bottom-0 h-[32%] w-[54%] rounded-t-full bg-card" />
        </div>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-normal text-muted-foreground">
          Harbour dawn — key frame
        </span>
      </Artboard>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        ZOOM {zoom}% · {v.rulers ? "RULERS ON" : "RULERS HIDDEN"}
      </p>
    </div>
  )
}
