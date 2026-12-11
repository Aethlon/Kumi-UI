import * as React from "react"

import { ImagePreview } from "@kumi/ui/image-preview"
import { useDemoValues } from "@kumi/ui/playground"

function plateSvg(c1: string, c2: string, sun: string, h = 150) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/><circle cx="710" cy="${h}" r="74" fill="${sun}" opacity=".85"/><path d="M0 390 Q240 270 500 360 T960 310 L960 540 L0 540 Z" fill="#141416"/><path d="M0 450 Q350 365 720 440 T960 405 L960 540 L0 540 Z" fill="#09090b"/></svg>`,
  )}`
}

const IMAGES = [
  {
    id: "ridge",
    src: plateSvg("#0f172a", "#3b82f6", "#fbbf24", 145),
    alt: "Generated ridge landscape used as a preview",
    caption: "Ridge line at first light",
    meta: "SEED 11",
  },
  {
    id: "harbour",
    src: plateSvg("#064e3b", "#10b981", "#38bdf8", 170),
    alt: "Generated harbour scene used as a preview",
    caption: "Harbour stills, second pass",
    meta: "SEED 23",
  },
  {
    id: "studio",
    src: plateSvg("#1e1b4b", "#8b5cf6", "#fb7185", 130),
    alt: "Generated studio scene used as a preview",
    caption: "Studio plate, final candidate",
    meta: "SEED 37",
  },
]

type Values = { showCaption: boolean }

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImagePreviewDemo() {
  const v = useDemoValues<Values>("image-preview")
  const [position, setPosition] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setPosition((value) => (value + 1) % IMAGES.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="grid w-full max-w-xl min-w-0 gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ImagePreview
        images={IMAGES}
        index={position}
        showCaption={v.showCaption}
        onIndexChange={(next) => setPosition(next)}
      />
      <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        IMAGE {String(position + 1).padStart(2, "0")} / {String(IMAGES.length).padStart(2, "0")}
      </span>
    </div>
  )
}
