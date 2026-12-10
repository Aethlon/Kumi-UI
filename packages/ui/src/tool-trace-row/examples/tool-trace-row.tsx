import { useEffect, useRef, useState } from "react"

import { ToolTraceRow } from "@kumi/ui/tool-trace-row"

const ROWS = [
  { name: "plan_query", status: "complete" as const, durationMs: 120, startedAt: "08:42:08", tokens: 310 },
  { name: "fetch_telemetry", status: "running" as const, durationMs: 1240, startedAt: "08:42:11", tokens: 1240 },
  { name: "vector_search", status: "complete" as const, durationMs: 812, startedAt: "08:42:12", tokens: 860 },
  { name: "deploy_relay", status: "pending" as const, startedAt: "08:42:15" },
]

/* Living example: walks the inspected step down the trace every 2.6s, pauses
   on hover/focus, hands over on interaction, and parks under reduced motion. */
function useLivingLoop(advance: () => void, intervalMs = 2600) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const advanceRef = useRef(advance)

  useEffect(() => {
    advanceRef.current = advance
  })

  useEffect(() => {
    if (handedOver || hovered || focused || typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => advanceRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [handedOver, hovered, focused, intervalMs])

  return {
    bind: {
      onPointerEnter: () => setHovered(true),
      onPointerLeave: () => setHovered(false),
      onFocusCapture: () => setFocused(true),
      onBlurCapture: () => setFocused(false),
      onClickCapture: () => setHandedOver(true),
    },
  }
}

export function ToolTraceRowExample() {
  const [selected, setSelected] = useState(ROWS[0].name)
  const loop = useLivingLoop(() => {
    setSelected((current) => {
      const index = ROWS.findIndex((row) => row.name === current)
      return ROWS[(index + 1) % ROWS.length].name
    })
  })

  return (
    <div className="grid w-full max-w-md gap-2" {...loop.bind}>
      {ROWS.map((row) => (
        <ToolTraceRow
          key={row.name}
          name={row.name}
          status={row.status}
          durationMs={row.durationMs}
          startedAt={row.startedAt}
          tokens={row.tokens}
          selected={selected === row.name}
          onSelect={setSelected}
        />
      ))}
    </div>
  )
}

export default ToolTraceRowExample
