import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentMetroMap } from "@kumi/ui/agent-metro-map"

const FULL_LINES = [
  {
    agent: "Atlas",
    stations: [
      { label: "Kickoff", time: "00:00" },
      { label: "Plan", time: "00:04" },
      { label: "Search", time: "00:09" },
      { label: "Review", time: "00:16" },
      { label: "Ship", time: "00:21" },
    ],
  },
  {
    agent: "Scout",
    color: "var(--rx-sky)",
    stations: [
      { label: "Kickoff", time: "00:01" },
      { label: "Read repo", time: "00:06" },
      { label: "Plan", time: "00:11" },
      { label: "Summarise", time: "00:15" },
    ],
  },
  {
    agent: "Relay",
    color: "var(--rx-violet)",
    stations: [
      { label: "Search", time: "00:03" },
      { label: "Edit", time: "00:08" },
      { label: "Test", time: "00:13" },
      { label: "Review", time: "00:18" },
      { label: "Ship", time: "00:22" },
    ],
  },
]

/* Calm autoplay: one more station per line every 2.6s, restarting after the
   full map. Pauses on hover/focus, hands over once the user acts. Reduced
   motion renders the full map statically. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentMetroMapDemo() {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = React.useState(() => FULL_LINES.map(() => 2))
  const living = useLivingDemo(() => {
    setVisible((current) => {
      const next = current.map((count, index) =>
        Math.min(FULL_LINES[index].stations.length, count + 1),
      )
      const complete = next.every((count, index) => count === FULL_LINES[index].stations.length)
      return complete ? FULL_LINES.map(() => 2) : next
    })
  })

  const lines = FULL_LINES.map((line, index) => ({
    ...line,
    stations: reduceMotion ? line.stations : line.stations.slice(0, visible[index]),
  }))

  return (
    <div {...living} className="w-full max-w-2xl">
      <AgentMetroMap lines={lines} />
    </div>
  )
}
