import * as React from "react"

import { ChatInput } from "@kumi/ui/chat-input"
import type { Attachment } from "@kumi/ui/attachment-tray"

const POOL: Attachment[] = [
  { id: "a1", name: "screenshot.png", meta: "1.8 MB" },
  { id: "a2", name: "notes.md", meta: "4 KB" },
]

const SCRIPT = [
  { text: "Checking the deploy log now…", attach: 0, recording: false },
  { text: "Here is the screenshot", attach: 1, recording: false },
  { text: "Both files are in the thread", attach: 2, recording: false },
  { text: "Dictating a quick reply", attach: 2, recording: true },
  { text: "", attach: 0, recording: false },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

export default function ChatInputDemo() {
  const [value, setValue] = React.useState((SCRIPT[0] as (typeof SCRIPT)[number]).text)
  const [messages, setMessages] = React.useState<string[]>(["Morning — thread is live."])
  const [attachments, setAttachments] = React.useState<Attachment[]>([])
  const [recording, setRecording] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [step, setStep] = React.useState(0)

  React.useEffect(() => {
    if (paused || stopped || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      const next = (step + 1) % SCRIPT.length
      setStep(next)
      const frame = SCRIPT[next] as (typeof SCRIPT)[number]
      setValue(frame.text)
      setAttachments(POOL.slice(0, frame.attach))
      setRecording(frame.recording)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [paused, stopped, step])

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
    <div
      className="flex w-full min-w-0 max-w-lg flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setStopped(true)}
    >
      <div className="flex flex-col gap-1.5 px-1">
        {messages.map((message, index) => (
          <div key={`${message}-${index}`} className="flex justify-end">
            <p className="s02-pop-in max-w-[88%] rounded-lg bg-muted px-3 py-2 text-sm font-normal text-foreground">
              {message}
            </p>
          </div>
        ))}
      </div>
      <ChatInput
        value={value}
        onValueChange={(next) => {
          setStopped(true)
          setValue(next)
        }}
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
