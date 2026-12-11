import * as React from "react"

import { StarredMessages, type StarredMessageItem } from "@kumi/ui/starred-messages"

const INITIAL: StarredMessageItem[] = [
  { id: "m1", author: "Priya", text: "The winning pricing line is option B — locking it in.", meta: "11:02" },
  { id: "m2", author: "You", text: "Reminder: ask Legal about the DPA clause before signing.", meta: "#B221C" },
]

export function StarredMessagesExample() {
  const [messages, setMessages] = React.useState(INITIAL)
  const [jumped, setJumped] = React.useState<string>("Nothing jumped to yet")
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)

  // Calm autoplay: cycle the jump target every 2.6s so rows show their
  // press/jump feedback. Pauses on hover/focus, hands over permanently on
  // the first pointer interaction, never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const target = INITIAL[step % INITIAL.length]
      setJumped(`Jumped to: ${target.text}`)
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full max-w-xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <StarredMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnstar={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default StarredMessagesExample
