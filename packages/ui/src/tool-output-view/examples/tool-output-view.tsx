import { useEffect, useRef, useState } from "react"

import { Button } from "@kumi/ui/button"
import { ToolOutputView } from "@kumi/ui/tool-output-view"

const OK_OUTPUT = `{
  "uptime": "99.2%",
  "throttle": 62,
  "relays": ["RELAY-0420", "RELAY-B77C"]
}`

const ERROR_OUTPUT = "relay_unreachable: heartbeat missed on RELAY-B77C after 3 retries"

/* Living example: alternates success and error output every 2.6s, pauses on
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

export function ToolOutputViewExample() {
  const [failed, setFailed] = useState(false)
  const loop = useLivingLoop(() => setFailed((value) => !value))

  return (
    <div className="grid w-full max-w-md gap-3" {...loop.bind}>
      <ToolOutputView
        title={failed ? "Stderr" : "Output"}
        tone={failed ? "error" : "default"}
        output={failed ? ERROR_OUTPUT : OK_OUTPUT}
      />
      <ToolOutputView title="Empty event log" output="" hideHeader />
      <div className="flex gap-2">
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={failed ? "ghost" : "secondary"} onClick={() => setFailed(false)}>
          Success
        </Button>
        <Button type="button" size="sm" className="min-h-11 sm:min-h-7" variant={failed ? "secondary" : "ghost"} onClick={() => setFailed(true)}>
          Error
        </Button>
      </div>
    </div>
  )
}

export default ToolOutputViewExample
