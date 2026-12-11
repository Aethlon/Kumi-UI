import * as React from "react"

import { AssistantMessage } from "@kumi/ui/assistant-message"
import { ChatThread } from "@kumi/ui/chat-thread"
import { UserMessage } from "@kumi/ui/user-message"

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

export default function ChatThreadExample() {
  const [open, setOpen] = React.useState(true)
  const loop = useLivingLoop(() => setOpen((value) => !value))

  return (
    <div {...loop.loopProps} className="w-full min-w-0 max-w-md">
      <ChatThread
        replyCount={2}
        open={open}
        onOpenChange={(next) => {
          loop.handOver()
          setOpen(next)
        }}
        replies={
          <>
            <AssistantMessage time="08:43">Top hit is relay-heartbeat.md.</AssistantMessage>
            <UserMessage time="08:44" status="read">
              Pin that one please.
            </UserMessage>
          </>
        }
      >
        <UserMessage time="08:42" status="read">
          Which doc covers relay heartbeats?
        </UserMessage>
      </ChatThread>
    </div>
  )
}
