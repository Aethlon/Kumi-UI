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
  const [selected, setSelected] = React.useState<string>("Nothing selected yet")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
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
