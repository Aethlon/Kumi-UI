import { useEffect, useRef, useState } from "react"

import { Badge } from "@kumi/ui/badge"
import { StageFrame } from "@kumi/ui/stage-frame"

/* Living preview: calm autoplay of the primary state. Pauses on hover/focus,
   hands over permanently on the first interaction, static under reduced
   motion. */
function useCalmLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [reduced, setReduced] = useState(() =>
    typeof window === "undefined"
      ? true
      : !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )
  const stepRef = useRef(step)
  stepRef.current = step

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  useEffect(() => {
    if (paused || held || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, held, reduced, intervalMs])

  return {
    "data-autoplay": held ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: () => setPaused(false),
    onPointerDownCapture: () => setHeld(true),
    onKeyDownCapture: () => setHeld(true),
  } as const
}

export default function StageFrameDemo() {
  const [open, setOpen] = useState(true)
  const loop = useCalmLoop(() => setOpen((value) => !value))

  return (
    <div {...loop} className="w-full">
      <StageFrame
        label="Stage / Preview"
        meta={open ? "LIVE" : "HELD"}
        collapsible
        open={open}
        onOpenChange={setOpen}
        footer={
          <>
            <span className="font-dotmatrix text-xs text-muted-foreground">CANVAS / 20PX</span>
            <Badge variant="outline" className="font-dotmatrix">
              {open ? "READY" : "COLLAPSED"}
            </Badge>
          </>
        }
      >
        <div className="flex w-full max-w-sm min-w-0 flex-col gap-2 rounded-lg border border-border/35 bg-card p-3">
          <span className="text-sm font-normal text-foreground">Preview surface</span>
          <span className="text-sm font-normal text-muted-foreground">
            Content sits centred on the dotted stage. Collapse the frame with the
            header toggle.
          </span>
        </div>
      </StageFrame>
    </div>
  )
}
