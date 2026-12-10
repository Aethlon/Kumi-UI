import * as React from "react"

import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { MessageActions } from "@kumi/ui/message-actions"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@kumi/ui/message"
import { StreamingText } from "@kumi/ui/streaming-text"
import { TypingIndicator } from "@kumi/ui/typing-indicator"

type Phase = "idle" | "typing" | "streaming" | "done"

const REPLY =
  "Vector search returned 128 chunks. I scored relevance, kept the top 10 and pushed them to the console — every hit is cited."

export default function MessageDemo() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [phase, setPhase] = React.useState<Phase>(() => (reduced ? "done" : "idle"))
  const [run, setRun] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [held, setHeld] = React.useState(false)

  React.useEffect(() => {
    if (paused || stopped || reduced) return
    if (phase === "idle") {
      const timer = window.setTimeout(() => setPhase("typing"), 700)
      return () => window.clearTimeout(timer)
    }
    if (phase === "typing") {
      const timer = window.setTimeout(() => setPhase("streaming"), 1500)
      return () => window.clearTimeout(timer)
    }
    if (phase === "done") {
      const timer = window.setTimeout(() => {
        setPhase("idle")
        setHeld(false)
        setRun((value) => value + 1)
      }, 2800)
      return () => window.clearTimeout(timer)
    }
    return
  }, [phase, run, paused, stopped, reduced])

  function replay() {
    setStopped(true)
    setHeld(false)
    setPhase("idle")
    setRun((value) => value + 1)
  }

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <MessageGroup className="max-w-full">
        <Message>
          <MessageAvatar label="Agent">AM</MessageAvatar>
          <MessageContent>
            <MessageHeader>
              <span className="text-foreground/80">Assistant</span>
              <span aria-hidden>·</span>
              <span className="font-dotmatrix">08:41</span>
            </MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>
                Indexed the telemetry handbook. Ask me anything about relay
                heartbeats.
              </BubbleContent>
            </Bubble>
            <MessageFooter>1.2s · 3 sources</MessageFooter>
          </MessageContent>
        </Message>

        <Message align="end">
          <MessageAvatar label="You">JK</MessageAvatar>
          <MessageContent>
            <MessageHeader>
              <span className="text-foreground/80">You</span>
              <span aria-hidden>·</span>
              <span className="font-dotmatrix">08:42</span>
            </MessageHeader>
            <Bubble align="end">
              <BubbleContent>
                Ship the top 10 to the console.
              </BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>

        {phase === "typing" ? (
          <div className="flex items-start gap-2.5 pl-0.5">
            <MessageAvatar label="Agent">AM</MessageAvatar>
            <div className="flex h-8 items-center px-3">
              <TypingIndicator label="Scoring relevance" />
            </div>
          </div>
        ) : null}

        {phase === "streaming" || phase === "done" ? (
          <Message
            key={`reply-${run}`}
            onLongPress={() => setHeld(true)}
            longPressLabel="Hold reveals message actions. The copy and regenerate buttons below are the visible equivalent."
          >
            <MessageAvatar label="Agent">AM</MessageAvatar>
            <MessageContent>
              <MessageHeader>
                <span className="text-foreground/80">Assistant</span>
                <span aria-hidden>·</span>
                <span className="font-dotmatrix">08:42</span>
              </MessageHeader>
              <Bubble variant="secondary">
                <BubbleContent>
                  {phase === "done" ? (
                    REPLY
                  ) : (
                    <StreamingText
                      text={REPLY}
                      speed={16}
                      chunk={2}
                      onComplete={() => setPhase("done")}
                    />
                  )}
                </BubbleContent>
              </Bubble>
              {phase === "done" ? (
                <div className="s02-reveal mt-0.5">
                  <MessageActions text={REPLY} onRegenerate={replay} />
                </div>
              ) : null}
            </MessageContent>
          </Message>
        ) : null}
      </MessageGroup>

      <div className="flex items-center justify-between gap-3 px-1">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {held
            ? "actions revealed (hold)"
            : phase === "idle"
              ? "waiting"
            : phase === "typing"
              ? "agent typing"
              : phase === "streaming"
                ? "streaming"
                : "answered"}
        </span>
      </div>
    </div>
  )
}
