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

export function StarterPromptsRowExample() {
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <p className="text-sm font-semibold text-foreground">How can I help?</p>
      <StarterPromptsRow
        label="Start with one of these"
        prompts={PROMPTS}
        onSelect={(prompt) => setSelected(`Selected: ${prompt.title}`)}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {selected}
      </p>
    </div>
  )
}

export default StarterPromptsRowExample
