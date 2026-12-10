import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { ToolCallDetail } from "@kumi/ui/tool-call-detail"

type Status = "complete" | "running" | "error"

const STATUS_CYCLE: Status[] = ["complete", "running", "error"]

/* Living example: cycles the call status every 2.6s, pauses on hover/focus,
   hands over on interaction, and parks under reduced motion. */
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

export function ToolCallDetailExample() {
  const [status, setStatus] = useState<Status>("complete")
  const loop = useLivingLoop(() => {
    setStatus((current) => STATUS_CYCLE[(STATUS_CYCLE.indexOf(current) + 1) % STATUS_CYCLE.length])
  })

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.bind}>
      <ToolCallDetail
        name="fetch_telemetry"
        status={status}
        duration={status === "running" ? "1.2s" : "0.4s"}
        toolCallId="call_9F2"
        tokens={1240}
        costLabel="$0.004"
        argsEntries={{ relay: "RELAY-0420", window: "15m", limit: 250 }}
        args={'{\n  "relay": "RELAY-0420",\n  "window": "15m"\n}'}
        result={
          status === "error"
            ? '{\n  "error": "relay_unreachable"\n}'
            : '{\n  "uptime": "99.2%",\n  "throttle": 62\n}'
        }
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={status === "complete" ? "secondary" : "ghost"} onClick={() => setStatus("complete")}>Complete</Button>
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={status === "running" ? "secondary" : "ghost"} onClick={() => setStatus("running")}>Running</Button>
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={status === "error" ? "secondary" : "ghost"} onClick={() => setStatus("error")}>Error</Button>
      </div>
    </div>
  )
}

export default ToolCallDetailExample
