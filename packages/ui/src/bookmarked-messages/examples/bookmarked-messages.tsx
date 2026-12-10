import * as React from "react"

import { BookmarkedMessages, type BookmarkedMessageItem } from "@kumi/ui/bookmarked-messages"

const INITIAL: BookmarkedMessageItem[] = [
  { id: "m1", author: "Agent", text: "The staging database resets nightly at 03:00 UTC.", meta: "07:15" },
  { id: "m2", author: "Priya", text: "Read the RFC before Thursday's design review.", meta: "#C304D" },
]

export function BookmarkedMessagesExample() {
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
      className="flex w-full max-w-xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <BookmarkedMessages
        messages={messages}
        onJump={(message) => setJumped(`Jumped to: ${message.text}`)}
        onUnbookmark={(message) => setMessages((current) => current.filter((entry) => entry.id !== message.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {jumped}
      </p>
    </div>
  )
}

export default BookmarkedMessagesExample
