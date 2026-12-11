import * as React from "react"

import { SuggestedReplies } from "@kumi/ui/suggested-replies"
import type { SuggestedReply } from "@kumi/ui/suggested-replies"

const SETS: SuggestedReply[][] = [
  [
    { id: "ship", text: "Sounds good — ship it", confidence: 0.92 },
    { id: "diff", text: "Let me check the diff first", confidence: 0.74 },
    { id: "later", text: "Hold off until QA signs off" },
  ],
  [
    { id: "merge", text: "Merge it once CI is green", confidence: 0.88 },
    { id: "notes", text: "Add the release notes first" },
  ],
]

/* Living preview: a fresh set of suggestions arrives on a calm 2.6s loop. It
   pauses on hover or focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function SuggestedRepliesExample() {
  const [setIndex, setSetIndex] = React.useState(0)
  const [suggestions, setSuggestions] = React.useState<SuggestedReply[]>(SETS[0] ?? [])
  const [draft, setDraft] = React.useState("")
  const loop = useLivingLoop(() => {
    const next = (setIndex + 1) % SETS.length
    setSetIndex(next)
    setSuggestions(SETS[next] ?? [])
  })

  function remove(id: string) {
    setSuggestions((previous) => previous.filter((entry) => entry.id !== id))
  }

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">The release candidate passed CI.</p>
      </div>
      <SuggestedReplies
        key={setIndex}
        suggestions={suggestions}
        onApply={(suggestion) => {
          setDraft(suggestion.text)
          remove(suggestion.id)
        }}
        onDismiss={() => {
          /* The component stages the exit itself; the parent keeps the list
             as the source of newer suggestions from the loop. */
        }}
      />
      {draft ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal text-foreground" role="status">
          Draft: {draft}
        </p>
      ) : null}
      <p
        role="status"
        className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
      >
        set {String(setIndex + 1).padStart(2, "0")} / {String(SETS.length).padStart(2, "0")} ·
        apply or dismiss to take over
      </p>
    </div>
  )
}

export default SuggestedRepliesExample
