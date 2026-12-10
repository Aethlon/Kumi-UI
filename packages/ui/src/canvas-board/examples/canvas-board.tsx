import * as React from "react"

import { CanvasBoard, CanvasBoardNode } from "@kumi/ui/canvas-board"

const ORDER = ["RELAY-A", "RELAY-B", "RELAY-C"]

/* Living preview: selection walks the canvas on a calm deterministic loop.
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

export default function CanvasBoardDemo() {
  const [selected, setSelected] = React.useState<string | null>(null)
  const loop = useLivingLoop(() =>
    setSelected((current) => {
      const index = current ? ORDER.indexOf(current) : -1
      return ORDER[(index + 1) % ORDER.length]
    }),
  )

  return (
    <div {...loop.props} className="w-full min-w-0">
      <CanvasBoard
        label="Canvas / 01"
        meta="3 NODES"
        selectedId={selected}
        onSelectedChange={setSelected}
        size="lg"
      >
        <CanvasBoardNode nodeId="RELAY-A" label="Relay A" description="INLET / 02" x={6} y={8} />
        <CanvasBoardNode
          nodeId="RELAY-B"
          label="Relay B"
          description="ROUTE / 07"
          x={38}
          y={36}
        />
        <CanvasBoardNode
          nodeId="RELAY-C"
          label="Relay C"
          description="OUTLET / 11"
          x={62}
          y={62}
        />
      </CanvasBoard>
    </div>
  )
}
