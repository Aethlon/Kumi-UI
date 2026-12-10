import * as React from "react"

import { QueueMessage } from "@kumi/ui/queue-message"

const FRAMES: string[][] = [
  ["First follow-up to the thread"],
  ["First follow-up to the thread", "Then summarize the relay logs"],
  ["First follow-up to the thread", "Then summarize the relay logs", "Close with the handoff"],
  ["Then summarize the relay logs", "Close with the handoff"],
]

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const listener = () => setReduced(query.matches)
    query.addEventListener?.("change", listener)
    return () => query.removeEventListener?.("change", listener)
  }, [])
  return reduced
}

/* Living example: the queued list grows and drains every 2.8s so the count,
   the rows and the cap state tween on their own. Pauses on hover/focus, hands
   over for good on interaction, and stays static under reduced motion. */
export function QueueMessageExample() {
  const [queue, setQueue] = React.useState<string[]>(FRAMES[0])
  const [sent, setSent] = React.useState<string[]>([])
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setQueue(FRAMES[stepRef.current])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  return (
    <div
      data-living={
        reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing"
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <QueueMessage
        queue={queue}
        onQueueChange={setQueue}
        maxItems={5}
        onSendAll={(items) => setSent(items)}
      />
      {sent.length > 0 ? (
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          sent={sent.join(" · ")}
        </p>
      ) : null}
    </div>
  )
}

export default QueueMessageExample
