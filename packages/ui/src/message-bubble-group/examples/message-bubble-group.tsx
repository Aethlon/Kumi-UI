import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ChatBubble } from "@kumi/ui/chat-bubble"
import { MessageBubbleGroup } from "@kumi/ui/message-bubble-group"

const LINES = [
  "Indexed the telemetry handbook.",
  "Scored 128 chunks, kept the top 10.",
  "Pushed citations to the console.",
]

export default function MessageBubbleGroupExample() {
  const [count, setCount] = React.useState(1)
  const [align, setAlign] = React.useState<"start" | "end">("start")

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <MessageBubbleGroup label="Assistant" time="08:41" align={align}>
        {LINES.slice(0, count).map((line) => (
          <ChatBubble key={line} tone="assistant">
            {line}
          </ChatBubble>
        ))}
      </MessageBubbleGroup>
      <div className="flex flex-wrap items-center gap-1.5 px-1">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={count >= LINES.length}
          onClick={() => setCount((value) => Math.min(value + 1, LINES.length))}
        >
          Add bubble
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setAlign((value) => (value === "start" ? "end" : "start"))}
        >
          Align {align === "start" ? "end" : "start"}
        </Button>
      </div>
    </div>
  )
}
