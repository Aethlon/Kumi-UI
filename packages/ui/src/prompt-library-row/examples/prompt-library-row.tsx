import * as React from "react"

import { PromptLibraryRow, type PromptLibraryItem } from "@kumi/ui/prompt-library-row"

const ITEMS: PromptLibraryItem[] = [
  { id: "standup", label: "Write a standup update", description: "Yesterday, today, blockers — in three short lines.", category: "WORK" },
  { id: "explain", label: "Explain like I'm five", description: "Same idea, plain words and a tiny analogy.", category: "LEARNING" },
  { id: "refactor", label: "Refactor this code", description: "Keep behavior identical; improve names and structure.", category: "CODE" },
  { id: "summarize", label: "Summarize a thread", description: "Decisions made, open questions, next actions.", category: "WORK" },
  { id: "translate", label: "Translate a paragraph", description: "Detect the language, keep the tone, note idioms.", category: "WRITING" },
]

export function PromptLibraryRowExample() {
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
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
