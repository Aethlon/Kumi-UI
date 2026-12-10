import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ChatBubble } from "@kumi/ui/chat-bubble"

const TONES = ["user", "assistant", "system", "tool"] as const
type Tone = (typeof TONES)[number]

const COPY: Record<Tone, string> = {
  user: "Ship the top 10 to the console.",
  assistant: "Indexed the handbook — 128 chunks scored, 10 kept.",
  system: "Conversation started in #design-ops",
  tool: "search_docs · 12 hits in 84ms",
}

export default function ChatBubbleExample() {
  const [tone, setTone] = React.useState<Tone>("assistant")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Bubble tone">
        {TONES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={value === tone ? "secondary" : "ghost"}
            aria-pressed={value === tone}
            onClick={() => setTone(value)}
          >
            {value}
          </Button>
        ))}
      </div>
      <ChatBubble tone={tone}>{COPY[tone]}</ChatBubble>
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        tone · {tone}
      </p>
    </div>
  )
}
