import { useState } from "react"

import { Button } from "@/components/ui/button"
import { PromptComposer } from "@/components/ui/prompt-composer"
import {
  QueuedMessageBar,
  type QueuedMessage,
} from "@/components/ui/queued-message-bar"

const SEED: QueuedMessage[] = [
  { id: "1", text: "Summarize the relay logs from this morning" },
  { id: "2", text: "Then draft a follow-up for the on-call handoff" },
]

export default function QueuedMessageBarDemo() {
  const [items, setItems] = useState<QueuedMessage[]>(SEED)
  const [text, setText] = useState("")

  function queue() {
    const trimmed = text.trim()
    if (!trimmed) return
    setItems((current) => [
      ...current,
      { id: `${Date.now()}`, text: trimmed },
    ])
    setText("")
  }

  return (
    <div className="grid w-full max-w-lg gap-2">
      <QueuedMessageBar
        items={items}
        onRemove={(id) =>
          setItems((current) => current.filter((item) => item.id !== id))
        }
        onSendNow={(id) =>
          setItems((current) => current.filter((item) => item.id !== id))
        }
      />
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Type, then queue it with the button…"
        onSubmit={queue}
        leftActions={
          <Button variant="ghost" size="sm" onClick={queue} disabled={!text.trim()}>
            Queue
          </Button>
        }
      />
    </div>
  )
}
