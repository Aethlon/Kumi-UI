import * as React from "react"

import { FollowUpPrompts, type FollowUpPromptItem } from "@kumi/ui/follow-up-prompts"

const PROMPTS: FollowUpPromptItem[] = [
  { id: "summarize", label: "Summarize the key risks", hint: "SHORT" },
  { id: "draft", label: "Draft a reply to the client" },
  { id: "steps", label: "Break this into steps" },
  { id: "compare", label: "Compare with the previous quarter" },
  { id: "sources", label: "Show your sources" },
  { id: "follow-up", label: "What should I ask next?" },
]

export function FollowUpPromptsExample() {
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")
  const [step, setStep] = React.useState(0)
  const hostRef = React.useRef<HTMLDivElement>(null)

  // Calm autoplay: press the real "+N MORE" toggle every 2.6s so the
  // overflow row stages open and closed. Pauses on hover/focus, hands over
  // permanently on the first pointer press on a chip, and never runs under
  // prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => {
      hostRef.current
        ?.querySelector<HTMLButtonElement>('[data-slot="follow-up-prompts-toggle"]')
        ?.click()
      setStep((value) => value + 1)
    }, 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      ref={hostRef}
      className="flex w-full max-w-xl flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="rounded-2xl border border-border/35 bg-card p-4">
        <p className="text-sm font-normal text-foreground">
          The migration is on track, with the data backfill finishing Friday.
        </p>
        <p className="mt-1 text-sm font-normal text-muted-foreground">
          Two regions still need a dry run before cutover.
        </p>
      </div>

      <FollowUpPrompts
        prompts={PROMPTS}
        label="Suggested follow-ups"
        maxVisible={4}
        onSelect={(prompt) => setSelected(`Selected: ${prompt.label}`)}
      />

      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {selected}
      </p>
    </div>
  )
}

export default FollowUpPromptsExample
