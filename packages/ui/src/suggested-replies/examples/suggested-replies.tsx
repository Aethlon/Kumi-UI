import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SuggestedReplies } from "@kumi/ui/suggested-replies"
import type { SuggestedReply } from "@kumi/ui/suggested-replies"

const INITIAL: SuggestedReply[] = [
  { id: "ship", text: "Sounds good — ship it", confidence: 0.92 },
  { id: "diff", text: "Let me check the diff first", confidence: 0.74 },
  { id: "later", text: "Hold off until QA signs off" },
]

export function SuggestedRepliesExample() {
  const [suggestions, setSuggestions] = React.useState(INITIAL)
  const [draft, setDraft] = React.useState("")

  function remove(id: string) {
    setSuggestions((previous) => previous.filter((entry) => entry.id !== id))
  }

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card px-3.5 py-3 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal text-foreground">The release candidate passed CI.</p>
      </div>
      <SuggestedReplies
        suggestions={suggestions}
        onApply={(suggestion) => {
          setDraft(suggestion.text)
          remove(suggestion.id)
        }}
        onDismiss={remove}
      />
      {draft ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal text-foreground" role="status">
          Draft: {draft}
        </p>
      ) : null}
      {suggestions.length === 0 ? (
        <Button size="sm" variant="ghost" className="w-fit" onClick={() => setSuggestions(INITIAL)}>
          Reset suggestions
        </Button>
      ) : null}
    </div>
  )
}

export default SuggestedRepliesExample
