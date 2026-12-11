import * as React from "react"

import { ImageArtifact } from "@kumi/ui/image-artifact"

function plateSvg(stroke: string, hub: string) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#121214"/><circle cx="180" cy="180" r="70" fill="none" stroke="${stroke}" stroke-width="2"/><circle cx="460" cy="180" r="70" fill="none" stroke="#e8e8e8" stroke-width="2"/><path d="M250 180h140" stroke="#888" stroke-width="2"/><circle cx="320" cy="180" r="6" fill="${hub}"/></svg>`,
  )}`
}

const PLATES = [
  {
    title: "Relay topology",
    src: plateSvg("#2dd4bf", "#2dd4bf"),
    alt: "Diagram of two relays connected through a shared hub",
    caption: "GENERATED · SEED 42",
    version: "V2",
  },
  {
    title: "Harbour pass",
    src: plateSvg("#38bdf8", "#38bdf8"),
    alt: "Harbour layout generated from the relay prompt",
    caption: "GENERATED · SEED 57",
    version: "V3",
  },
  {
    title: "Ridge study",
    src: plateSvg("#fbbf24", "#fbbf24"),
    alt: "Ridge study generated from the relay prompt",
    caption: "GENERATED · SEED 91",
    version: "V4",
  },
] as const

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageArtifactDemo() {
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
      className="w-full max-w-xl min-w-0"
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
        <ImageArtifact
          title={plate.title}
          src={plate.src}
          alt={plate.alt}
          caption={plate.caption}
          version={plate.version}
        />
      ) : null}
    </div>
  )
}
