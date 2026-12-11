import * as React from "react"

import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { MessageActions } from "@kumi/ui/message-actions"
import { Message, MessageContent } from "@kumi/ui/message"

const TEXT =
  "Indexing complete: 128 chunks scored, 10 kept and stored with citations."

const SEQUENCE = ["Helpful", "Copy", "Not helpful", "Not helpful"] as const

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

export default function MessageActionsDemo() {
  const [last, setLast] = React.useState("No interaction yet")
  const indexRef = React.useRef(0)
  const hostRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const label = SEQUENCE[indexRef.current % SEQUENCE.length]
    indexRef.current += 1
    hostRef.current
      ?.querySelector<HTMLElement>(`[aria-label="${label}"]`)
      ?.click()
  })

  return (
    <div
      ref={hostRef}
      {...loop.loopProps}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
    >
      <Message>
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>{TEXT}</BubbleContent>
          </Bubble>
          <MessageActions
            text={TEXT}
            revealOnHover={false}
            onCopy={() => setLast("Copied to clipboard")}
            onRegenerate={() => setLast("Regenerating response")}
            onFeedback={(feedback) =>
              setLast(
                feedback === "good"
                  ? "Marked helpful"
                  : feedback === "bad"
                    ? "Marked not helpful"
                    : "Feedback cleared"
              )
            }
          />
        </MessageContent>
      </Message>
      <p
        aria-live="polite"
        className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
      >
        {last}
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Inside a <code className="font-dotmatrix text-[0.7rem]">Message</code>{" "}
        the row fades in on hover; on touch it stays visible. Copy, retry and
        feedback all report their state.
      </p>
    </div>
  )
}
