import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ChatFooter } from "@kumi/ui/chat-footer"
import { Input } from "@kumi/ui/input"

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
    loopProps: {
      "data-autoplay": engaged
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function ChatFooterExample() {
  const [sent, setSent] = React.useState(false)
  const [borderless, setBorderless] = React.useState(false)
  const loop = useLivingLoop(() => setBorderless((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35">
        <ChatFooter
          variant={borderless ? "borderless" : "default"}
          hint="Enter to send · Shift+Enter for a new line"
        >
          <Input aria-label="Message" placeholder="Message the room" className="flex-1" />
          <Button type="button" size="sm" onClick={() => setSent(true)}>
            Send
          </Button>
        </ChatFooter>
      </div>
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent ? "sent · just now" : "not sent yet"}
      </p>
    </div>
  )
}
