import * as React from "react"

import { AssistantMessage } from "@kumi/ui/assistant-message"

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

export default function AssistantMessageExample() {
  /* Under reduced motion the loop never runs, so start from the finished
     static state (no streaming cursor). */
  const [streaming, setStreaming] = React.useState(
    () =>
      !(
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ),
  )
  const loop = useLivingLoop(() => setStreaming((value) => !value))

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <AssistantMessage
        time="08:41"
        streaming={streaming}
        meta={streaming ? "scoring relevance" : "1.2s · 3 sources"}
      >
        Vector search returned 128 chunks. I scored relevance, kept the top 10
        and pushed them to the console.
      </AssistantMessage>
    </div>
  )
}
