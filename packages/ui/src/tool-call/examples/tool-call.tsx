import { useEffect, useRef, useState } from "react"

import { ToolCall } from "@kumi/ui/tool-call"
import { useDemoValues } from "@kumi/ui/playground"

type ToolCallValues = {
  status: "running" | "complete" | "error" | "pending"
}

const STATUS_CYCLE: ToolCallValues["status"][] = ["complete", "running", "error", "pending"]

/* Living example: cycles the call status every 2.6s, pauses on hover/focus,
   hands over once the row is used, and parks under reduced motion. */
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

export default function ToolCallDemo() {
  const v = useDemoValues<ToolCallValues>("tool-call")
  const [override, setOverride] = useState<ToolCallValues["status"] | null>(null)
  const status = override ?? v.status
  const loop = useLivingLoop(() => {
    setOverride((current) => {
      const active = current ?? v.status
      return STATUS_CYCLE[(STATUS_CYCLE.indexOf(active) + 1) % STATUS_CYCLE.length]
    })
  })

  return (
    <div className="grid w-full max-w-md gap-2" {...loop.bind}>
      <ToolCall
        name="fetch_telemetry"
        status={status}
        duration={status === "running" ? "1.2s" : status === "pending" ? undefined : "0.4s"}
        defaultOpen
        args='{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'
        result={
          status === "error"
            ? '{\n  "error": "relay_unreachable"\n}'
            : status === "pending"
              ? undefined
              : '{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
        }
      />
    </div>
  )
}
