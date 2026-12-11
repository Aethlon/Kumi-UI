import * as React from "react"

import { MessageList } from "@kumi/ui/message-list"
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

const TEXTS = [
  "First turn in the room.",
  "Message 2 appended.",
  "Message 3 appended.",
  "Message 4 appended.",
] as const

export default function MessageListExample() {
  const [messages, setMessages] = React.useState<string[]>([TEXTS[0]])
  const loop = useLivingLoop(() => {
    setMessages((previous) =>
      previous.length >= TEXTS.length ? [TEXTS[0]] : [...previous, TEXTS[previous.length]],
    )
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="flex h-64 flex-col">
        <MessageList variant="framed" className="min-h-0 flex-1">
          {messages.map((text, index) => (
            <UserMessage key={`${text}-${index}`} time="08:42">
              {text}
            </UserMessage>
          ))}
        </MessageList>
      </div>
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-brand transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
        <span>{messages.length} in list</span>
      </p>
    </div>
  )
}
