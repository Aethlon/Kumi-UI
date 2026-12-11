import * as React from "react"

import { ThreadDivider, type ThreadDividerPerson } from "@kumi/ui/thread-divider"

const PEOPLE: ThreadDividerPerson[] = [
  { name: "Miko Tanaka", tone: "sky" },
  { name: "Keropunk", tone: "emerald" },
  { name: "Yuki Oni", tone: "rose" },
  { name: "Ada Lovelace", tone: "amber" },
  { name: "Grace Hopper", tone: "violet" },
]

const SEQUENCE = [
  { replies: 4, open: false },
  { replies: 5, open: false },
  { replies: 5, open: true },
  { replies: 6, open: true },
] as const

/* Living preview: replies land and the thread opens on a calm 2.6s loop. It
   pauses on hover or focus, hands over permanently on the first interaction
   (the Open button stays yours), and stays static under
   prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ThreadDividerExample() {
  const [replies, setReplies] = React.useState(4)
  const [open, setOpen] = React.useState(false)
  const loop = useLivingLoop(() => {
    const index = SEQUENCE.findIndex((entry) => entry.replies === replies && entry.open === open)
    const next = SEQUENCE[(index + 1) % SEQUENCE.length] ?? SEQUENCE[0]
    setReplies(next.replies)
    setOpen(next.open)
  })

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-4">
      <ThreadDivider
        label="Launch plan"
        replyCount={replies}
        participants={PEOPLE}
        lastActive="2M AGO"
        openLabel={open ? "Close" : "Open"}
        onOpen={() => setOpen((value) => !value)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {open ? "Thread open" : "Thread closed"} - {replies} replies
      </p>
    </div>
  )
}
