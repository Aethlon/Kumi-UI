import * as React from "react"

import { ContentFrame } from "@kumi/ui/content-frame"

/* Living preview: the disclosure opens and closes on a calm deterministic
   loop. It pauses on hover/focus, hands over on the first interaction and
   stays static under prefers-reduced-motion. */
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

export default function ContentFrameDemo() {
  const [expanded, setExpanded] = React.useState(false)
  const loop = useLivingLoop(() => setExpanded((value) => !value))

  return (
    <div {...loop.props} className="w-full min-w-0">
      <ContentFrame
        eyebrow="Changelog"
        meta="08:42"
        title="Relay routing, quietly rebuilt"
        description="A narrower reading measure for release notes and field reports."
        collapsible
        expanded={expanded}
        onExpandedChange={setExpanded}
        footer={<span className="font-dotmatrix text-xs text-muted-foreground">DOC / 0142</span>}
      >
        <div className="flex flex-col gap-3 text-sm font-normal text-muted-foreground">
          <p>
            The new routing pass keeps every relay on the shortest healthy path
            while holding the matte obsidian surface steady for operators.
          </p>
          <p>
            Expanded sections stay in the reading flow - no overlay, no modal,
            just the next paragraph where you expect it.
          </p>
        </div>
      </ContentFrame>
    </div>
  )
}
