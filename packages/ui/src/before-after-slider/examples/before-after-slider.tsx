import * as React from "react"

import { BeforeAfterSlider } from "@kumi/ui/before-after-slider"
import { useDemoValues } from "@kumi/ui/playground"

/* Living preview: a calm autoplay moving the split. It pauses on hover/focus,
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

const PLATE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="55%" stop-color="#1e293b"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient></defs><rect width="960" height="540" fill="url(#sky)"/><circle cx="710" cy="145" r="78" fill="#fbbf24" opacity=".88"/><path d="M0 390 Q240 280 480 370 T960 320 L960 540 L0 540 Z" fill="#18181b"/><path d="M0 440 Q320 350 640 430 T960 400 L960 540 L0 540 Z" fill="#09090b"/><path d="M90 120 H250 M90 144 H195" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" opacity=".55"/></svg>`,
)}`

type Values = { showLabels: boolean }

const STAGES = [50, 85, 15] as const

export default function BeforeAfterSliderDemo() {
  const v = useDemoValues<Values>("before-after-slider")
  const [stage, setStage] = React.useState(0)
  const [manualValue, setManualValue] = React.useState<number | null>(null)
  const loop = useLivingLoop(() => {
    setManualValue(null)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const value = manualValue ?? (STAGES[stage] ?? 50)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl min-w-0 gap-3">
      <BeforeAfterSlider
        before={{
          src: PLATE_SVG,
          alt: "Generated frame before sharpening",
          label: "Soft",
          filter: "blur(2.5px) brightness(0.88) saturate(0.7)",
        }}
        after={{
          src: PLATE_SVG,
          alt: "Generated frame after sharpening",
          label: "Sharp",
          filter: "contrast(1.16) saturate(1.25)",
        }}
        value={value}
        onValueChange={setManualValue}
        showLabels={v.showLabels}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SPLIT {Math.round(value)}%
      </p>
    </div>
  )
}
