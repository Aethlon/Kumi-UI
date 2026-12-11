import * as React from "react"

import { ChatBubble } from "@kumi/ui/chat-bubble"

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

const TONES = ["user", "assistant", "system", "tool"] as const
type Tone = (typeof TONES)[number]

const COPY: Record<Tone, string> = {
  user: "Ship the top 10 to the console.",
  assistant: "Indexed the handbook — 128 chunks scored, 10 kept.",
  system: "Conversation started in #design-ops",
  tool: "search_docs · 12 hits in 84ms",
}

export default function ChatBubbleExample() {
  const [tone, setTone] = React.useState<Tone>("assistant")
  const indexRef = React.useRef(TONES.indexOf("assistant"))
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % TONES.length
    setTone(TONES[indexRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ChatBubble tone={tone}>{COPY[tone]}</ChatBubble>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        tone · {tone}
      </p>
    </div>
  )
}
