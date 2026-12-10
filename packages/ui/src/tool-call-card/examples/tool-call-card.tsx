import { useEffect, useRef, useState } from "react"

import { ToolCallCard } from "@kumi/ui/tool-call-card"

interface DemoCall {
  id: string
  name: string
  status: "running" | "complete" | "error"
  duration: string
  summary?: string
  args?: string
  result?: string
}

const INITIAL: DemoCall[] = [
  {
    id: "tc1",
    name: "git.diff",
    status: "complete",
    duration: "140ms",
    summary: "3 files changed",
    args: '{ "base": "main", "stat": true }',
    result: "packages/tokens/dark.css | 12 ++--",
  },
  {
    id: "tc2",
    name: "vitest.run",
    status: "error",
    duration: "1.9s",
    summary: "1 suite timed out",
    args: '{ "filter": "agent-inbox" }',
    result: "Error: Worker connection closed after 1900ms",
  },
]

/* Living example: flips the failed call between error and running every 2.6s,
   pauses on hover/focus, hands over on interaction, parks under reduced motion. */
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

export default function ToolCallCardDemo() {
  const [calls, setCalls] = useState<DemoCall[]>(INITIAL)
  const loop = useLivingLoop(() => {
    setCalls((current) =>
      current.map((call) =>
        call.id === "tc2"
          ? call.status === "error"
            ? { ...call, status: "running", summary: "re-running…", duration: "0.1s" }
            : { ...call, status: "error", summary: "1 suite timed out", duration: "1.9s" }
          : call,
      ),
    )
  })

  function retry(id: string) {
    setCalls((current) =>
      current.map((call) =>
        call.id === id
          ? { ...call, status: "running", summary: "re-running…", duration: "0.1s" }
          : call,
      ),
    )
  }

  return (
    <div {...loop.bind}>
      <ToolCallCard calls={calls} onRetry={retry} />
    </div>
  )
}
