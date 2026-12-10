import * as React from "react"

import { EmptyFrame } from "@kumi/ui/empty-frame"

type Variant = "default" | "quiet"

/* Living preview: the frame breathes between its two surfaces on a calm
   deterministic loop. It pauses on hover/focus, hands over on the first
   interaction and stays static under prefers-reduced-motion. */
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
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function EmptyFrameDemo() {
  const [variant, setVariant] = React.useState<Variant>("default")
  const [count, setCount] = React.useState(0)
  const loop = useLivingLoop(() =>
    setVariant((value) => (value === "default" ? "quiet" : "default")),
  )

  return (
    <div {...loop.props} className="flex w-full min-w-0 flex-col gap-2">
      <EmptyFrame
        variant={variant}
        onAction={() => {
          loop.takeOver()
          setCount((value) => value + 1)
        }}
        actionLabel="Create a project"
      >
        Projects you create will appear here. Start with a blank workspace and give it a name.
      </EmptyFrame>
      <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {"Frame " + variant + " / Created " + String(count).padStart(2, "0")}
      </span>
    </div>
  )
}
