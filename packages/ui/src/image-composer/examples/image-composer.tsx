import * as React from "react"

import { ImageComposer, type ComposerImage, type ImageComposerPayload } from "@kumi/ui/image-composer"

/* Living example: the attached image set steps through a calm deterministic
   cycle until the user interacts. Pauses on hover/focus, hands over
   permanently on first press, static under prefers-reduced-motion. */
const HERO: ComposerImage = { id: "hero", name: "hero-banner.png", meta: "1.2 MB" }
const SHOT: ComposerImage = { id: "shot", name: "product-shot.jpg", meta: "840 KB" }
const GRID: ComposerImage = { id: "grid", name: "texture-grid.png", meta: "2.1 MB" }
const CYCLE: ComposerImage[][] = [[HERO], [HERO, SHOT], [SHOT], [SHOT, GRID]]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ImageComposerExample() {
  const [sent, setSent] = React.useState<ImageComposerPayload[]>([])
  const [images, setImages] = React.useState<ComposerImage[]>(CYCLE[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % CYCLE.length
      setImages(CYCLE[stepRef.current])
    }, 2700)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full min-w-0 max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <ImageComposer
        images={images}
        onImagesChange={setImages}
        onAddImage={() =>
          setImages((current) => [
            ...current,
            { id: `shot-${current.length + 1}`, name: `product-shot-${current.length}.jpg`, meta: "840 KB" },
          ])
        }
        onSubmit={(payload) => setSent((current) => [...current, payload])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted image prompts">
          {sent.map((payload, index) => (
            <li key={index} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{payload.images.length} img] {payload.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
