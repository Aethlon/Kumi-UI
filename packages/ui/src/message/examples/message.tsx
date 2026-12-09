import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Bubble, BubbleContent } from "@kumi/ui/bubble"
import { Button } from "@kumi/ui/button"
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
  const [phase, setPhase] = React.useState<Phase>("idle")
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    if (phase === "idle") {
      const timer = window.setTimeout(() => setPhase("typing"), 700)
      return () => window.clearTimeout(timer)
    }
    if (phase === "typing") {
      const timer = window.setTimeout(() => setPhase("streaming"), 1500)
      return () => window.clearTimeout(timer)
    }
    return
  }, [phase, run])

  function replay() {
    setPhase("idle")
    setRun((value) => value + 1)
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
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
          <Message key={`reply-${run}`}>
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
          {phase === "idle"
            ? "waiting"
            : phase === "typing"
              ? "agent typing"
              : phase === "streaming"
                ? "streaming"
                : "answered"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={replay}
          className="gap-1.5 text-muted-foreground"
        >
          <ArrowClockwise size={14} weight="light" />
          Replay
        </Button>
      </div>
    </div>
  )
}
