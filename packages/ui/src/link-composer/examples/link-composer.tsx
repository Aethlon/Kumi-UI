import * as React from "react"

import { LinkComposer } from "@kumi/ui/link-composer"

/* Living example: the draft steps through link snapshots until the user
   interacts. Pauses on hover/focus, hands over permanently on first press,
   static under prefers-reduced-motion. */
const DRAFTS = [
  "See the ",
  "See the [Kumi UI](https://kumi.dev) ",
  "See the [docs](https://kumi.dev/docs) ",
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export function LinkComposerExample() {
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
      <LinkComposer label="Insert a link" value={text} onValueChange={setText} />
      <LinkComposer label="Disabled" defaultValue="Locked draft" defaultUrl="https://example.com" disabled />
    </div>
  )
}

export default LinkComposerExample
