import * as React from "react"

import { SlugInput } from "@kumi/ui/slug-input"

const TITLES = [
  "Shipping the New Docs!",
  "Designing Forms That Feel Alive",
  "Tokens Colour the Signals",
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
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

export default function SlugInputDemo() {
  const [title, setTitle] = React.useState<string>(TITLES[0])
  const [slug, setSlug] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % TITLES.length
    setTitle(TITLES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-4">
      <p className="text-sm font-normal text-foreground">
        Post title: <span className="text-muted-foreground">{title}</span>
      </p>
      <SlugInput
        label="Page slug"
        source={title}
        prefix="/blog/"
        hint="Auto-filled from the title until you edit it."
        onValueChange={setSlug}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        /blog/{slug || "—"}
      </p>
    </div>
  )
}
