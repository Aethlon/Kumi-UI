import * as React from "react"

import { SavedPrompts, type SavedPromptItem } from "@kumi/ui/saved-prompts"

const INITIAL: SavedPromptItem[] = [
  { id: "s1", text: "Turn these notes into a crisp status update", note: "Weekly — Fridays", meta: "WORK" },
  { id: "s2", text: "Explain this error like a senior engineer would", meta: "CODE" },
  { id: "s3", text: "Summarize the thread and list open questions", meta: "WORK" },
]

export function SavedPromptsExample() {
  const [items, setItems] = React.useState(INITIAL)
  const [used, setUsed] = React.useState<string>("Nothing used yet")
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  // Calm autoplay: use the next saved prompt every 2.6s (the same handler a
  // row click calls). Pauses on hover/focus, hands over permanently on the
  // first pointer interaction, and stays static under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      const target = INITIAL[step % INITIAL.length]
      setUsed(`Used: ${target.text}`)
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
      <SavedPrompts
        items={items}
        onUse={(item) => setUsed(`Used: ${item.text}`)}
        onRemove={(item) => setItems((current) => current.filter((entry) => entry.id !== item.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {used}
      </p>
    </div>
  )
}

export default SavedPromptsExample
