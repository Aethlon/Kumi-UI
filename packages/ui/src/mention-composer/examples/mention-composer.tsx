import * as React from "react"

import { MentionComposer } from "@kumi/ui/mention-composer"

/* Living example: the draft types a mention query on its own, so the inline
   panel opens and filters. Pauses on hover/focus, hands over permanently on
   first press, static under prefers-reduced-motion. */
const DRAFTS = [
  "Update for the team: ",
  "Update for the team: @a",
  "Update for the team: @ad",
  "Update for the team: @ada",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function MentionComposerExample() {
  const [text, setText] = React.useState(DRAFTS[0])
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const stepRef = React.useRef(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      stepRef.current = (stepRef.current + 1) % DRAFTS.length
      setText(DRAFTS[stepRef.current])
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on"
      }
      className="flex w-full max-w-xl flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
      onKeyDownCapture={() => setStopped(true)}
    >
      <MentionComposer label="Write an update" value={text} onValueChange={setText} />
      <MentionComposer label="Disabled" defaultValue="Locked draft" disabled />
    </div>
  )
}

export default MentionComposerExample
