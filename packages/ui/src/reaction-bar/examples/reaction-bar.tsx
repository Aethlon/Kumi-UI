import * as React from "react"

import {
  ReactionBar,
  type ReactionBarReaction,
} from "@kumi/ui/reaction-bar"

const INITIAL: ReactionBarReaction[] = [
  { emoji: "♥", count: 8, active: true, by: ["Maya", "Jon", "Ana"] },
  { emoji: "👍", count: 12, by: ["Rin", "Sam", "Ada"] },
  { emoji: "🎉", count: 3, by: ["Noa"] },
]

// Deterministic 2.6s steps: a remote reaction lands, a celebration toggles
// on, the heart toggles off, then the bar resets.
function reactionsAt(step: number): ReactionBarReaction[] {
  const phase = ((step % 4) + 4) % 4
  if (phase === 0) return INITIAL
  if (phase === 1) {
    return INITIAL.map((reaction, index) =>
      index === 1 ? { ...reaction, count: reaction.count + 1 } : reaction
    )
  }
  if (phase === 2) {
    return INITIAL.map((reaction, index) =>
      index === 1
        ? { ...reaction, count: reaction.count + 1 }
        : index === 2
          ? { ...reaction, count: reaction.count + 1, active: true }
          : reaction
    )
  }
  return INITIAL.map((reaction, index) =>
    index === 0
      ? { ...reaction, count: reaction.count - 1, active: false }
      : index === 1
        ? { ...reaction, count: reaction.count + 1 }
        : index === 2
          ? { ...reaction, count: reaction.count + 1, active: true }
          : reaction
  )
}

export default function ReactionBarDemo() {
  const [reactions, setReactions] =
    React.useState<ReactionBarReaction[]>(INITIAL)
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  // Calm autoplay: cycle the primary reaction state every 2.6s. Pauses on
  // hover/focus, hands over permanently on the first pointer interaction,
  // and stays static under prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      setStep((value) => {
        const next = value + 1
        setReactions(reactionsAt(next))
        return next
      })
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <p className="px-1 text-sm font-normal text-foreground">
        The new release is live — changelog, registry and docs are all in sync.
      </p>
      <ReactionBar reactions={reactions} onReactionsChange={setReactions} />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <span
          aria-live="polite"
          className="ml-auto font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums uppercase"
        >
          {reactions.reduce((total, item) => total + item.count, 0)} total
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Click a pill to toggle it: the count pops on an eased tween, the active
        pill carries the brand tint with its count printed beside it, and the
        tooltip lists who reacted.
      </p>
    </div>
  )
}
