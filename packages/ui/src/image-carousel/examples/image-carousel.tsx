import { useState } from "react"

import { ImageCarousel } from "@kumi/ui/image-carousel"
import { useDemoValues } from "@kumi/ui/playground"

function sceneSvg(a: string, b: string, orb: string, y: number) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${a}"/><stop offset="100%" stop-color="${b}"/></linearGradient></defs><rect width="960" height="540" fill="url(#g)"/><circle cx="690" cy="${y}" r="84" fill="${orb}" opacity=".85"/><path d="M0 390 Q260 280 510 365 T960 320 L960 540 L0 540 Z" fill="#141416"/><path d="M0 455 Q340 370 720 440 T960 410 L960 540 L0 540 Z" fill="#09090b"/></svg>`,
  )}`
}

const IMAGES = [
  {
    id: "one",
    src: sceneSvg("#0f172a", "#3b82f6", "#fbbf24", 145),
    alt: "First generated slide image",
    caption: "Opening frame — dawn pass",
    meta: "SEED 04",
  },
  {
    id: "two",
    src: sceneSvg("#111827", "#10b981", "#38bdf8", 175),
    alt: "Second generated slide image",
    caption: "Mid sequence — harbour turn",
    meta: "SEED 19",
  },
  {
    id: "three",
    src: sceneSvg("#1e1b4b", "#a855f7", "#fb7185", 130),
    alt: "Third generated slide image",
    caption: "Closing frame — ridge return",
    meta: "SEED 41",
  },
]

type Values = {
  aspect: "video" | "standard" | "wide"
  autoplay: boolean
}

export default function ImageCarouselDemo() {
  const v = useDemoValues<Values>("image-carousel")
  const [position, setPosition] = useState(0)
  const [stopped, setStopped] = useState(false)

  return (
    <div
      className="grid w-full max-w-xl min-w-0 gap-3"
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ImageCarousel
        images={IMAGES}
        aspect={v.aspect}
        autoplayMs={v.autoplay && !stopped ? 2600 : 0}
        onIndexChange={(next) => setPosition(next)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          SLIDE {String(position + 1).padStart(2, "0")} / {String(IMAGES.length).padStart(2, "0")}
        </p>
        <p className="text-xs font-normal text-muted-foreground">
          Drag to swipe · hold the slide to pause · Shift+F10 also pauses
        </p>
      </div>
    </div>
  )
}
