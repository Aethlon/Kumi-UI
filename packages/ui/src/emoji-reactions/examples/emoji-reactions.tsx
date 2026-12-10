import * as React from "react"

import { EmojiReactions } from "@kumi/ui/emoji-reactions"
import type { EmojiReaction } from "@kumi/ui/emoji-reactions"

const CELEBRATE = "\u{1F389}"
const HEART = "\u2764\uFE0F"
const SEQUENCE = [CELEBRATE, HEART, CELEBRATE, HEART]

export function EmojiReactionsExample() {
  const [reactions, setReactions] = React.useState<EmojiReaction[]>([
    { id: "like", emoji: "\u{1F44D}", label: "thumbs up", count: 2 },
  ])
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)

  // Calm autoplay: add celebrate + heart, then remove them again, every
  // 2.6s. Pauses on hover/focus, hands over on first pointer interaction,
  // never runs under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const emoji = SEQUENCE[step % SEQUENCE.length]
      const label = emoji === CELEBRATE ? "celebrate" : "heart"
      setReactions((previous) => {
        const existing = previous.find((entry) => entry.emoji === emoji)
        if (existing) {
          const nextActive = !existing.active
          return previous
            .map((entry) =>
              entry.id === existing.id
                ? { ...entry, active: nextActive, count: Math.max(0, entry.count + (nextActive ? 1 : -1)) }
                : entry
            )
            .filter((entry) => entry.count > 0)
        }
        return [...previous, { id: emoji, emoji, label, count: 1, active: true }]
      })
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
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
        <p className="text-sm font-normal text-foreground">The build is green across the board.</p>
      </div>
      <EmojiReactions reactions={reactions} onChange={setReactions} />
    </div>
  )
}

export default EmojiReactionsExample
