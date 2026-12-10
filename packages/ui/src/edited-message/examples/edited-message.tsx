import * as React from "react"

import { EditedMessage } from "@kumi/ui/edited-message"

export default function EditedMessageExample() {
  const [note, setNote] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)

  // Calm autoplay: open then close the history every 2.6s so the staggered
  // entrance replays. Pauses on hover/focus, hands over permanently on the
  // first toggle, never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      setOpen((value) => !value)
      setNote(open ? "History closed" : "History open")
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, open])

  return (
    <div
      className="flex w-full max-w-md flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <EditedMessage sender="Mira" time="09:12" avatarLabel="MI"
        history={[{ text: "Ship the draft at noon.", time: "09:02" }, { text: "Ship something at noon.", time: "09:00" }]}
        showHistory={open}
        onShowHistoryChange={(next) => {
          setStopped(true)
          setOpen(next)
          setNote(next ? "History open" : "History closed")
        }}>
        Ship the final draft at noon.
      </EditedMessage>
      <span aria-live="polite" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{note || "press view history"}</span>
    </div>
  )
}
