import { useState } from "react"

import { PromptComposer } from "@/components/ui/prompt-composer"
import { PromptHistory } from "@/components/ui/prompt-history"

const HISTORY = [
  { id: "1", text: "Summarize the relay logs from this morning", time: "09:12" },
  { id: "2", text: "Draft a handoff note for the on-call rotation", time: "08:47" },
  { id: "3", text: "Compare the last two eval runs and flag regressions", time: "YDAY" },
  { id: "4", text: "Write up the incident timeline for INC-204", time: "MON" },
]

export default function PromptHistoryDemo() {
  const [text, setText] = useState("")

  return (
    <div className="w-full max-w-lg">
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Message the agent…"
        leftActions={<PromptHistory items={HISTORY} onSelect={setText} />}
      />
    </div>
  )
}
