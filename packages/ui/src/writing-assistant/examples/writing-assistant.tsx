import * as React from "react"

import { WritingAssistant } from "@kumi/ui/writing-assistant"

const INITIAL =
  "We noticed checkout retries kept spinning without a limit so we added jitter and a 5x cap to stop the spike."

/* Living example: the tone preset cycles Concise → Formal → Bullet list →
   original on a calm 2.6s loop via the controlled draft props; hover/focus
   pauses it, typing or clicking any control hands over permanently, timers
   clean up on unmount, and reduced motion pins the original draft. */
const STEPS: Array<{ tone: string | null; draft?: string }> = [
  { tone: null, draft: INITIAL },
  { tone: "Concise" },
  { tone: "Formal" },
  { tone: "Bullet list" },
]

export default function WritingAssistantDemo() {
  const [draft, setDraft] = React.useState(INITIAL)
  const [tone, setTone] = React.useState<string | null>(null)
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const loopActive = !paused && !handedOver && !reduced

  React.useEffect(() => {
    if (!loopActive) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % STEPS.length), 2600)
    return () => window.clearInterval(timer)
  }, [loopActive])

  React.useEffect(() => {
    if (!loopActive) return
    const step = STEPS[tick % STEPS.length] as (typeof STEPS)[number]
    // Drive the preset through the same callbacks the buttons use: for named
    // tones, clicking is simulated by setting tone + preset text via state
    // sync below; the original step restores the initial draft.
    if (step.draft !== undefined) {
      setDraft(step.draft)
      setTone(null)
    } else if (step.tone) {
      setTone(step.tone)
    }
  }, [loopActive, tick])

  return (
    <div
      data-example="writing-assistant"
      data-loop-active={loopActive || undefined}
      data-handover={handedOver || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setHandedOver(true)}
      onKeyDownCapture={() => setHandedOver(true)}
      className="flex w-full min-w-0 flex-col gap-3"
    >
      <WritingAssistant
        draft={draft}
        onDraftChange={setDraft}
        activeSuggestion={tone}
        onActiveSuggestionChange={setTone}
      />
      <span aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">
        {tone ? `${tone} applied` : "original draft"}
      </span>
    </div>
  )
}
