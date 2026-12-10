import * as React from "react"

import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { MessageActions } from "@kumi/ui/message-actions"
import { Message, MessageContent } from "@kumi/ui/message"

const TEXT =
  "Indexing complete: 128 chunks scored, 10 kept and stored with citations."

const SEQUENCE = ["Helpful", "Copy", "Not helpful", "Not helpful"]

export default function MessageActionsDemo() {
  const [last, setLast] = React.useState("No interaction yet")
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const hostRef = React.useRef<HTMLDivElement>(null)

  // Calm autoplay: cycle the primary actions (feedback, drawn copy check)
  // every 2.6s. Pauses on hover/focus, hands over permanently on the first
  // pointer interaction, never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const label = SEQUENCE[step % SEQUENCE.length]
      hostRef.current
        ?.querySelector<HTMLElement>(`[aria-label="${label}"]`)
        ?.click()
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      ref={hostRef}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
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
