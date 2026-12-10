import * as React from "react"

import { AttachmentTray, type Attachment } from "@kumi/ui/attachment-tray"
import { PromptBar } from "@kumi/ui/prompt-bar"

const POOL: Attachment[] = [
  { id: "a1", name: "relay-logs.txt", meta: "42 KB" },
  { id: "a2", name: "spec.md", meta: "3 KB" },
]

export default function PromptBarDemo() {
  const [value, setValue] = React.useState("")
  const [sent, setSent] = React.useState<string[]>([])
  const [attachments, setAttachments] = React.useState<Attachment[]>([POOL[0]])
  const [streaming, setStreaming] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  React.useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    []
  )

  function submit(text: string) {
    setSent((current) => [...current.slice(-2), text])
    setValue("")
    setStreaming(true)
    timer.current = window.setTimeout(() => setStreaming(false), 2400)
  }

  function stop() {
    if (timer.current) window.clearTimeout(timer.current)
    setStreaming(false)
    setSent((current) => [...current.slice(-2), "stopped"])
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <PromptBar
        value={value}
        onValueChange={setValue}
        onSubmit={submit}
        streaming={streaming}
        onStop={stop}
        maxLength={4000}
        attachments={
          attachments.length > 0 ? (
            <AttachmentTray
              attachments={attachments}
              onRemove={(id) =>
                setAttachments((current) => current.filter((item) => item.id !== id))
              }
            />
          ) : undefined
        }
        leftActions={
          <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
            {streaming ? "running" : "idle"}
          </span>
        }
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {sent.length === 0 ? "enter to run · stop while streaming" : "last: " + sent[sent.length - 1]}
      </p>
    </div>
  )
}
