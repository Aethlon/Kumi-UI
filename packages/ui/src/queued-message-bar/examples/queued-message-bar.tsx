import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PromptComposer } from "@kumi/ui/prompt-composer"
import {
  QueuedMessageBar,
  type QueuedMessage,
} from "@kumi/ui/queued-message-bar"

const SEED: QueuedMessage[] = [
  { id: "1", text: "Summarize the relay logs from this morning" },
  { id: "2", text: "Then draft a follow-up for the on-call handoff" },
]

const FRAMES: QueuedMessage[][] = [
  SEED,
  [SEED[0]],
  [SEED[0], { id: "3", text: "Close with the incident timeline" }],
  [SEED[1], { id: "3", text: "Close with the incident timeline" }],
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

/* Living example: the waiting list rotates every 2.8s so rows enter and leave
   while the printed count follows. Pauses on hover/focus, hands over for good
   on interaction, and stays static under reduced motion. */
export default function QueuedMessageBarDemo() {
  const [items, setItems] = React.useState<QueuedMessage[]>(SEED)
  const [text, setText] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % FRAMES.length
      setItems(FRAMES[stepRef.current])
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver])

  function queue() {
    const trimmed = text.trim()
    if (!trimmed) return
    setItems((current) => [
      ...current,
      { id: `q-${current.length + 1}-${trimmed}`, text: trimmed },
    ])
    setText("")
  }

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
      className="grid w-full max-w-lg gap-2"
    >
      <QueuedMessageBar
        items={items}
        onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
        onSendNow={(id) => setItems((current) => current.filter((item) => item.id !== id))}
      />
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Type, then queue it with the button…"
        onSubmit={queue}
        leftActions={
          <Button variant="ghost" size="sm" onClick={queue} disabled={!text.trim()} className="min-h-11 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:min-h-7">
            Queue
          </Button>
        }
      />
    </div>
  )
}
