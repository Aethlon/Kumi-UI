import * as React from "react"

import { ImageTools, type ImageToolsAdjustments } from "@kumi/ui/image-tools"
import { useDemoValues } from "@kumi/ui/playground"

function candidatePlate(c1: string, c2: string, sun: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/><circle cx="660" cy="145" r="80" fill="${sun}" opacity=".88"/><path d="M0 375 L290 250 L540 355 L780 215 L960 325 L960 540 L0 540 Z" fill="#141416"/><path d="M0 445 L410 350 L730 430 L960 375 L960 540 L0 540 Z" fill="#09090b"/></svg>`,
  )}`
}

const PLATE = candidatePlate("#0f172a", "#3b82f6", "#fbbf24")

const PRESETS: { label: string; values: ImageToolsAdjustments }[] = [
  { label: "ORIGINAL", values: { brightness: 100, contrast: 100, saturation: 100, blur: 0 } },
  { label: "VIVID", values: { brightness: 105, contrast: 115, saturation: 160, blur: 0 } },
  { label: "MONO", values: { brightness: 102, contrast: 112, saturation: 0, blur: 0 } },
  { label: "SOFT", values: { brightness: 112, contrast: 88, saturation: 80, blur: 3 } },
]

type Values = { showReadout: boolean }

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageToolsDemo() {
  const v = useDemoValues<Values>("image-tools")
  const [step, setStep] = React.useState(0)
  const [current, setCurrent] = React.useState<ImageToolsAdjustments | null>(null)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)
  const preset = PRESETS[step % PRESETS.length] ?? PRESETS[0]
  const adjustments = current ?? preset?.values

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      const next = (stepRef.current + 1) % PRESETS.length
      stepRef.current = next
      setStep(next)
      setCurrent(PRESETS[next]?.values ?? null)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-2xl min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      {adjustments ? (
        <ImageTools
          src={PLATE}
          alt="Generated frame to adjust"
          showReadout={v.showReadout}
          adjustments={adjustments}
          onAdjustmentsChange={(next) => setCurrent(next)}
        />
      ) : null}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {adjustments ? (
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {preset?.label} · BRIGHTNESS {adjustments.brightness}% · BLUR {adjustments.blur}px
          </span>
        ) : null}
      </div>
    </div>
  )
}
