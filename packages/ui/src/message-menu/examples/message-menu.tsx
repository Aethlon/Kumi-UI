import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageMenu } from "@kumi/ui/message-menu"

const TEXT = "Ship the release notes after the build."

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    engaged,
    paused,
    reduced,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function MessageMenuExample() {
  const [pinned, setPinned] = React.useState(true)
  const [deleted, setDeleted] = React.useState(false)
  const [status, setStatus] = React.useState("Menu actions report here")
  const pinnedRef = React.useRef(true)
  const loop = useLivingLoop(() => {
    if (deleted) return
    const next = !pinnedRef.current
    pinnedRef.current = next
    setPinned(next)
    setStatus(next ? "Pinned the message" : "Unpinned the message")
  })

  function togglePin() {
    const next = !pinnedRef.current
    pinnedRef.current = next
    setPinned(next)
    setStatus(next ? "Pinned the message" : "Unpinned the message")
  }

  if (deleted) {
    return (
      <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
        <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
          <p className="text-sm font-normal text-muted-foreground">Message deleted</p>
        </div>
        <Button size="sm" variant="secondary" className="w-fit" onClick={() => setDeleted(false)}>
          Undo delete
        </Button>
      </div>
    )
  }

  return (
    <div
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
    >
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <div className="flex items-start gap-2">
          <p className="min-w-0 flex-1 text-sm font-normal text-foreground">{TEXT}</p>
          <MessageMenu
            copyText={TEXT}
            pinned={pinned}
            onCopy={() => setStatus("Copied the message")}
            onReply={() => setStatus("Replying to the message")}
            onEdit={() => setStatus("Editing the message")}
            onPin={togglePin}
            onDelete={() => setDeleted(true)}
          />
        </div>
        {pinned ? (
          <p className="mt-2 flex items-center gap-1.5 font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
            Pinned
          </p>
        ) : null}
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  )
}

export default MessageMenuExample
