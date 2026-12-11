import * as React from "react"

import { PromptLibraryRow, type PromptLibraryItem } from "@kumi/ui/prompt-library-row"

/* Living preview: selection steps through the cards on a calm 2.6s beat,
   pause on hover/focus, hand over permanently on first interaction, static
   under prefers-reduced-motion. The loop clicks the real card buttons, so the
   pressed state and readout follow the same path a tap takes. */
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
    onKeyDown: () => setHandedOver(true),
  }
}

const ITEMS: PromptLibraryItem[] = [
  { id: "standup", label: "Write a standup update", description: "Yesterday, today, blockers — in three short lines.", category: "WORK" },
  { id: "explain", label: "Explain like I'm five", description: "Same idea, plain words and a tiny analogy.", category: "LEARNING" },
  { id: "refactor", label: "Refactor this code", description: "Keep behavior identical; improve names and structure.", category: "CODE" },
  { id: "summarize", label: "Summarize a thread", description: "Decisions made, open questions, next actions.", category: "WORK" },
  { id: "translate", label: "Translate a paragraph", description: "Detect the language, keep the tone, note idioms.", category: "WRITING" },
]

export function PromptLibraryRowExample() {
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")
  const [step, setStep] = React.useState(0)
  const hostRef = React.useRef<HTMLDivElement>(null)
  const loop = useLivingLoop(() => {
    const cards = hostRef.current?.querySelectorAll<HTMLElement>('[data-slot="prompt-library-item"]')
    cards?.[step % ITEMS.length]?.click()
    setStep((value) => value + 1)
  })

  return (
    <div {...loop} ref={hostRef} className="flex w-full max-w-xl flex-col gap-3">
      <PromptLibraryRow
        label="Prompt library"
        items={ITEMS}
        onSelect={(item) => setSelected(`Selected: ${item.label}`)}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {selected}
      </p>
    </div>
  )
}

export default PromptLibraryRowExample
