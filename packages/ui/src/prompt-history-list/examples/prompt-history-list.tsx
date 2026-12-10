import * as React from "react"

import { PromptHistoryList, type PromptHistoryItem } from "@kumi/ui/prompt-history-list"

const INITIAL: PromptHistoryItem[] = [
  { id: "p1", text: "Summarize the launch risks in three bullets", meta: "09:14", source: "Launch plan" },
  { id: "p2", text: "Rewrite this paragraph for a non-technical reader", meta: "08:57", source: "Blog draft" },
  { id: "p3", text: "What changed in the API between v1 and v2?", meta: "YESTERDAY", source: "Docs chat" },
]

export function PromptHistoryListExample() {
  const [items, setItems] = React.useState(INITIAL)
  const [reused, setReused] = React.useState<string>("Nothing reused yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <PromptHistoryList
        label="Recent prompts"
        items={items}
        onReuse={(item) => setReused(`Reused: ${item.text}`)}
        onRemove={(item) => setItems((current) => current.filter((entry) => entry.id !== item.id))}
      />
      <p role="status" className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
        {reused}
      </p>
    </div>
  )
}

export default PromptHistoryListExample
