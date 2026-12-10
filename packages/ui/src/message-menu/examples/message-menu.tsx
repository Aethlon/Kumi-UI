import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MessageMenu } from "@kumi/ui/message-menu"

const TEXT = "Ship the release notes after the build."

export function MessageMenuExample() {
  const [pinned, setPinned] = React.useState(true)
  const [deleted, setDeleted] = React.useState(false)
  const [status, setStatus] = React.useState("Menu actions report here")
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  // Calm autoplay: flip the pinned meta every 2.8s (the menu's primary menu
  // state) until the user hovers, focuses, or first presses anything.
  React.useEffect(() => {
    if (paused || stopped || reduced || deleted) return
    const timer = window.setTimeout(() => {
      setPinned((value) => !value)
      setStatus(pinned ? "Unpinned the message" : "Pinned the message")
    }, 2800)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, deleted, pinned])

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
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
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
            onPin={() => {
              setPinned((value) => !value)
              setStatus(pinned ? "Unpinned the message" : "Pinned the message")
            }}
            onDelete={() => setDeleted(true)}
          />
        </div>
        {pinned ? (
          <p className="mt-2 font-dotmatrix text-xs tracking-wide text-muted-foreground uppercase">Pinned</p>
        ) : null}
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {status}
      </p>
    </div>
  )
}

export default MessageMenuExample
