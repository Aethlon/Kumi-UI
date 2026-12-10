import * as React from "react"

import { DirectionProvider, useDirection } from "@kumi/ui/direction"

/* Living preview: the reading direction flips on a calm deterministic loop.
   It pauses on hover/focus, hands over on the first interaction and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    takeOver: () => setHandedOver(true),
    props: {
      "data-autoplay": handedOver
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "running",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
    },
  }
}

function DirectionReadout() {
  const { dir, setDir } = useDirection()
  const loop = useLivingLoop(() => setDir(dir === "ltr" ? "rtl" : "ltr"))

  return (
    <div {...loop.props} className="flex flex-col gap-3">
      <div className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground uppercase">
        <span aria-hidden className="size-1.5 rounded-full bg-rx-sky" />
        {dir === "ltr" ? "Left to right" : "Right to left"}
        <span aria-hidden className="ms-auto">
          {dir === "ltr" ? "â†’" : "â†"}
        </span>
      </div>
      <div
        role="group"
        aria-label="Reading direction demo. Press Enter or Space to flip."
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return
          event.preventDefault()
          setDir(dir === "ltr" ? "rtl" : "ltr")
          loop.takeOver()
        }}
        className="rounded-lg outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      >
        <p
          key={dir}
          className="s02-pop-in text-sm font-normal text-foreground [animation-duration:var(--duration-menu)] motion-reduce:animate-none"
        >
          The quick brown fox aligns to the start of the line. In RTL this paragraph
          flips its reading direction and its text start moves to the right edge.
        </p>
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Press Enter or Space inside the reading area to flip the direction yourself.
      </p>
    </div>
  )
}

export default function DirectionDemo() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border/35 bg-card p-4">
      <DirectionProvider>
        <DirectionReadout />
      </DirectionProvider>
    </div>
  )
}
