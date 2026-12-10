import * as React from "react"

import { MessageReactions } from "@kumi/ui/message-reactions"
import type { MessageReaction } from "@kumi/ui/message-reactions"

const INITIAL: MessageReaction[] = [
  { id: "like", emoji: "\u{1F44D}", label: "thumbs up", count: 3 },
  { id: "heart", emoji: "\u2764\uFE0F", label: "heart", count: 1, active: true },
  { id: "celebrate", emoji: "\u{1F389}", label: "celebrate", count: 2 },
]

export function MessageReactionsExample() {
  const [reactions, setReactions] = React.useState(INITIAL)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)

  function applyToggle(id: string, nextActive: boolean) {
    setReactions((previous) =>
      previous.map((entry) =>
        entry.id === id
          ? { ...entry, active: nextActive, count: Math.max(0, entry.count + (nextActive ? 1 : -1)) }
          : entry
      )
    )
  }

  // Calm autoplay: walk the chips in order every 2.6s so counts roll and
  // the active pop shows itself. Pauses on hover/focus, hands over on the
  // first pointer interaction, never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const target = INITIAL[step % INITIAL.length]
      const current = reactions.find((entry) => entry.id === target.id)
      applyToggle(target.id, !(current?.active ?? false))
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
    // reactions read fresh each tick via the step dep; toggle is stable here
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, stopped, reduced, step])

  return (
    <div
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">Release notes are published.</p>
      </div>
      <MessageReactions
        reactions={reactions}
        onToggle={(reaction, nextActive) => applyToggle(reaction.id, nextActive)}
      />
    </div>
  )
}

export default MessageReactionsExample
