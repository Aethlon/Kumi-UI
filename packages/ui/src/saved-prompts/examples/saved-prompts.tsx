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

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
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
