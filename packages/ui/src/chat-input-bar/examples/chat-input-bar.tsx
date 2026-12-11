import * as React from "react"

import { ChatInputBar } from "@kumi/ui/chat-input-bar"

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

const DRAFT = "Standup moved to 9"

export default function ChatInputBarExample() {
  const [value, setValue] = React.useState("")
  const [last, setLast] = React.useState("Nothing sent yet")
  const [count, setCount] = React.useState(0)
  /* Deterministic 3-step cycle: empty -> draft (send enables) -> sent
     (bar clears, count advances), then repeat. */
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % 3
    if (indexRef.current === 1) {
      setValue(DRAFT)
    } else if (indexRef.current === 2) {
      setCount((prev) => prev + 1)
      setLast(`Sent: ${DRAFT}`)
      setValue("")
    } else {
      setValue("")
    }
  })

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ChatInputBar
        value={value}
        onValueChange={setValue}
        placeholder="Message the room"
        onAttach={() => setLast("Attachment picker opened")}
        onSubmit={(text) => {
          setCount((prev) => prev + 1)
          setLast(`Sent: ${text}`)
        }}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {last} · {count} sent
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Type something and press Enter (or the send button). The bar clears
        after each send.
      </p>
    </div>
  )
}
