import * as React from "react"

import { ImageCompare } from "@kumi/ui/image-compare"
import { useDemoValues } from "@kumi/ui/playground"

const PLATE_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#09090b"/><stop offset="50%" stop-color="#1d243a"/><stop offset="100%" stop-color="#059669"/></linearGradient></defs><rect width="960" height="540" fill="url(#bg)"/><circle cx="280" cy="180" r="88" fill="#34d399" opacity=".75"/><circle cx="670" cy="145" r="46" fill="#38bdf8" opacity=".65"/><path d="M0 370 L310 240 L560 355 L760 220 L960 330 L960 540 L0 540 Z" fill="#141416"/><path d="M0 440 L420 340 L740 420 L960 365 L960 540 L0 540 Z" fill="#09090b"/></svg>`,
)}`

type Values = { showLabels: boolean }

const POSITIONS = [50, 85, 15, 50] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageCompareDemo() {
  const v = useDemoValues<Values>("image-compare")
  const [position, setPosition] = React.useState(50)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % POSITIONS.length
      setPosition(POSITIONS[stepRef.current] ?? 50)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-xl min-w-0 gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ImageCompare
        before={{
          src: PLATE_SVG,
          alt: "Original generated frame before colour pass",
          label: "Original",
          filter: "grayscale(0.9) brightness(0.85)",
        }}
        after={{
          src: PLATE_SVG,
          alt: "Generated frame after colour pass",
          label: "Colour pass",
          filter: "saturate(1.35) contrast(1.12)",
        }}
        position={position}
        onPositionChange={setPosition}
        showLabels={v.showLabels}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          COMPARE {Math.round(position)}%
        </span>
      </div>
    </div>
  )
}
