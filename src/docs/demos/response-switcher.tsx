import { useState } from "react"

import { ResponseSwitcher } from "@/components/ui/response-switcher"

const RESPONSES = [
  "First attempt: rewrote the settings layout from scratch.",
  "Second attempt: consolidated existing panels into one shell.",
  "Third attempt: kept the layout, swapped in the new tokens only.",
]

export default function ResponseSwitcherDemo() {
  const [index, setIndex] = useState(0)
  return (
    <div className="grid max-w-md gap-3">
      <p className="text-sm font-normal text-foreground">{RESPONSES[index]}</p>
      <ResponseSwitcher count={RESPONSES.length} index={index} onIndexChange={setIndex} />
    </div>
  )
}
