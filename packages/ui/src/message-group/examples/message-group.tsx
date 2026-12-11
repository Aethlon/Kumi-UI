import * as React from "react"

import { AssistantMessage } from "@kumi/ui/assistant-message"
import { MessageGroup } from "@kumi/ui/message-group"
import { UserMessage } from "@kumi/ui/user-message"
import { cn } from "@kumi/utils"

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

export default function MessageGroupExample() {
  const [divided, setDivided] = React.useState(false)
  const loop = useLivingLoop(() => setDivided((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <MessageGroup
        label={divided ? "Today" : "Assistant"}
        time={divided ? undefined : "08:41"}
        initials={divided ? undefined : "AM"}
        divider={divided}
      >
        <AssistantMessage>Indexed the telemetry handbook.</AssistantMessage>
        <AssistantMessage>Ask me anything about relay heartbeats.</AssistantMessage>
      </MessageGroup>
      <MessageGroup label="You" time="08:42" initials="YO">
        <UserMessage>Ship the top 10 to the console.</UserMessage>
      </MessageGroup>
      <p
        aria-live="polite"
        className="flex items-center gap-1.5 px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            divided ? "bg-rx-sky" : "bg-brand",
          )}
        />
        Header / {divided ? "divider · today" : "sender · assistant"}
      </p>
    </div>
  )
}
