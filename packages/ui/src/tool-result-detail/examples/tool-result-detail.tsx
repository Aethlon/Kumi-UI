import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { ToolResultDetail } from "@kumi/ui/tool-result-detail"

/* Living example: alternates the result status every 2.6s, pauses on
   hover/focus, hands over on interaction, and parks under reduced motion. */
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

export function ToolResultDetailExample() {
  const [failed, setFailed] = useState(false)
  const loop = useLivingLoop(() => setFailed((value) => !value))

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.bind}>
      <ToolResultDetail
        status={failed ? "error" : "complete"}
        duration={failed ? "0.8s" : "0.4s"}
        output={
          failed
            ? `{
  "error": "relay_unreachable",
  "retries": 3
}`
            : `{
  "uptime": "99.2%",
  "throttle": 62
}`
        }
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={failed ? "ghost" : "secondary"} onClick={() => setFailed(false)}>Complete</Button>
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={failed ? "secondary" : "ghost"} onClick={() => setFailed(true)}>Error</Button>
      </div>
    </div>
  )
}

export default ToolResultDetailExample
