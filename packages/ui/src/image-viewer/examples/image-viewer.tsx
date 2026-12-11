import * as React from "react"

import { ImageViewer } from "@kumi/ui/image-viewer"

function plateSvg(stroke: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" fill="#121214"/><circle cx="320" cy="200" r="90" fill="none" stroke="${stroke}" stroke-width="2"/><circle cx="320" cy="200" r="6" fill="${stroke}"/></svg>`,
  )}`
}

const PLATES = [
  { src: plateSvg("#2dd4bf"), alt: "Generated relay diagram", caption: "RENDER / 640×400 · SEED 42" },
  { src: plateSvg("#38bdf8"), alt: "Generated harbour relay diagram", caption: "RENDER / 640×400 · SEED 57" },
  { src: plateSvg("#fbbf24"), alt: "Generated ridge relay diagram", caption: "RENDER / 640×400 · SEED 91" },
] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageViewerDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const plate = PLATES[index % PLATES.length] ?? PLATES[0]

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % PLATES.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      className="flex w-full flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      {plate ? (
        <>
          <ImageViewer src={plate.src} alt={plate.alt} caption={plate.caption} />
          <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            {plate.caption}
          </p>
        </>
      ) : null}
    </div>
  )
}
