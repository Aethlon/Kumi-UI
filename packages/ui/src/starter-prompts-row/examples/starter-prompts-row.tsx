import * as React from "react"

import { StarterPromptsRow, type StarterPromptItem } from "@kumi/ui/starter-prompts-row"

const PROMPTS: StarterPromptItem[] = [
  {
    id: "plan",
    title: "Plan a launch",
    description: "Turn a one-line idea into a week-by-week rollout plan.",
    meta: "PLANNING",
  },
  {
    id: "review",
    title: "Review my draft",
    description: "Check tone, clarity, and structure, then suggest edits.",
    meta: "WRITING",
  },
  {
    id: "explain",
    title: "Explain a concept",
    description: "Break down a tricky topic with a concrete example.",
    meta: "LEARNING",
  },
  {
    id: "brainstorm",
    title: "Brainstorm names",
    description: "Generate and shortlist names for a new project.",
    meta: "CREATIVE",
  },
]

/* Living preview: the chosen starter advances on a calm 2.6s loop. It pauses
   on hover or focus, hands over permanently on the first interaction, and
   stays static under prefers-reduced-motion. */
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

export function StarterPromptsRowExample() {
  const [activeId, setActiveId] = React.useState<string | null>("plan")
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")
  const loop = useLivingLoop(() => {
    setActiveId((current) => {
      const index = PROMPTS.findIndex((prompt) => prompt.id === current)
      return PROMPTS[(index + 1) % PROMPTS.length]?.id ?? "plan"
    })
  })

  return (
    <div {...loop} className="flex w-full min-w-0 max-w-xl flex-col gap-3">
      <p className="text-sm font-semibold text-foreground">How can I help?</p>
      <StarterPromptsRow
        label="Start with one of these"
        prompts={PROMPTS}
        activeId={activeId}
        onSelect={(prompt) => {
          setActiveId(prompt.id)
          setSelected(`Selected: ${prompt.title}`)
        }}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {selected}
      </p>
    </div>
  )
}

export default StarterPromptsRowExample
