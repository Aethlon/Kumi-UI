import * as React from "react"

import { ChatInput } from "@kumi/ui/chat-input"
import type { Attachment } from "@kumi/ui/attachment-tray"

const POOL: Attachment[] = [
  { id: "a1", name: "screenshot.png", meta: "1.8 MB" },
  { id: "a2", name: "notes.md", meta: "4 KB" },
]

export default function ChatInputDemo() {
  const [value, setValue] = React.useState("")
  const [messages, setMessages] = React.useState<string[]>(["Morning — thread is live."])
  const [attachments, setAttachments] = React.useState<Attachment[]>([])
  const [recording, setRecording] = React.useState(false)

  function attach() {
    const next = POOL.find((item) => !attachments.some((a) => a.id === item.id))
    if (next) setAttachments((current) => [...current, next])
  }

  function submit(text: string) {
    setMessages((current) => [
      ...current.slice(-2),
      text + (attachments.length > 0 ? "  ·  " + attachments.length + " attachment(s)" : ""),
    ])
    setAttachments([])
    setValue("")
  }

  return (
    <div className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3">
      <div className="flex flex-col gap-1.5 px-1">
        {messages.map((message, index) => (
          <div key={index} className="flex justify-end">
            <p className="max-w-[88%] rounded-lg bg-muted px-3 py-2 text-sm font-normal text-foreground">
              {message}
            </p>
          </div>
        ))}
      </div>
      <ChatInput
        value={value}
        onValueChange={setValue}
        onSubmit={submit}
        attachments={attachments}
        onAttachmentsChange={setAttachments}
        onAttach={attach}
        onMic={() => {}}
        micPressed={recording}
        onMicPressChange={setRecording}
        maxLength={1000}
      />
      <p className="px-1 font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {recording ? "recording · " : "ready · "}
        {attachments.length} attached
      </p>
    </div>
  )
}
