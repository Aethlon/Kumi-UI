import * as React from "react"

import { ImageCropper, type ImageCropRect } from "@kumi/ui/image-cropper"

const SAMPLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='800' height='600' fill='%231d1d22'/%3E%3Ccircle cx='400' cy='280' r='120' fill='%233b82f6'/%3E%3Crect x='180' y='420' width='440' height='24' fill='%23f4f4f5'/%3E%3C/svg%3E"

const CROP_STAGES: ImageCropRect[] = [
  { x: 15, y: 15, width: 60, height: 55 },
  { x: 25, y: 20, width: 50, height: 45 },
  { x: 10, y: 25, width: 70, height: 40 },
]

/* Living preview: a calm autoplay of the primary state change (the
   crop box eases between rects). It pauses on hover/focus, hands
   over permanently on the first interaction (dragging included), and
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

export default function ImageCropperExample() {
  const [crop, setCrop] = React.useState<ImageCropRect>(CROP_STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % CROP_STAGES.length
    setCrop(CROP_STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-xl gap-3">
      <ImageCropper src={SAMPLE} alt="Sample artwork used for cropping" crop={crop} onCropChange={setCrop} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {`CROP W ${Math.round(crop.width)}% · H ${Math.round(crop.height)}%`}
      </p>
    </div>
  )
}
