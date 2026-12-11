import * as React from "react"
import { ArrowRightIcon as ArrowRight, FileTextIcon as FileText } from "@kumi/icons"

import { Chip } from "../chip/chip"
import { Input } from "../input/input"
import { SendButton } from "../send-button/send-button"
import { cn } from "@kumi/utils"

type CollaborationKind = "message" | "handoff" | "question"

interface CollaborationMessage {
  id?: string
  from: string
  to: string
  text: string
  kind?: CollaborationKind
  files?: string[]
}

function AgentChip({ name, muted = false }: { name: string; muted?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-xs font-normal whitespace-nowrap",
        muted ? "bg-muted text-muted-foreground" : "bg-muted text-foreground",
      )}
    >
      <span className="truncate">{name}</span>
    </span>
  )
}

function CollaborationStream({
  messages,
  onSend,
  placeholder = "Message the team…",
  className,
}: {
  messages: CollaborationMessage[]
  onSend?: (text: string) => void
  placeholder?: string
  className?: string
}) {
  const [draft, setDraft] = React.useState("")

  function submit() {
    const text = draft.trim()
    if (!text) return
    onSend?.(text)
    setDraft("")
  }

  return (
    <section
      data-slot="collaboration-stream"
      aria-label="Collaboration stream"
      className={cn(
        "flex w-full max-w-xl flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in",
        className,
      )}
    >
      <div aria-live="polite" className="s02-list-in flex flex-col gap-3">
        {messages.map((message, index) => {
          const kind = message.kind ?? "message"
          const tinted = kind === "handoff" || kind === "question"
          return (
            <div
              key={message.id ?? `${message.from}-${message.to}-${index}`}
              data-slot="collaboration-stream-row"
              data-kind={kind}
              className={cn(
                "flex flex-col gap-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                kind === "handoff" && "rounded-xl bg-brand/10 px-3 py-2.5",
                kind === "question" && "rounded-xl bg-rx-amber/[0.07] px-3 py-2.5",
              )}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <AgentChip name={message.from} />
                <ArrowRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-muted-foreground"
                />
                <AgentChip name={message.to} muted />
                {tinted ? (
                  <span
                    className={cn(
                      "ml-auto shrink-0 font-dotmatrix text-[0.6rem] tracking-wide uppercase",
                      kind === "question" ? "text-rx-amber" : "text-brand",
                    )}
                  >
                    {kind}
                  </span>
                ) : null}
              </div>
              <p className="text-sm font-normal text-muted-foreground">{message.text}</p>
              {message.files && message.files.length > 0 ? (
                <div className="mt-0.5 flex flex-wrap gap-1.5">
                  {message.files.map((file) => (
                    <Chip key={file} variant="muted" className="font-dotmatrix text-[0.65rem]">
                      <FileText size={12} weight="light" aria-hidden />
                      {file}
                    </Chip>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
        {messages.length === 0 ? (
          <p className="py-4 text-center text-sm font-normal text-muted-foreground">
            No messages yet.
          </p>
        ) : null}
      </div>

      {onSend ? (
        <div className="flex items-center gap-2">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                submit()
              }
            }}
            placeholder={placeholder}
            aria-label="Message the team"
            className="min-w-0 flex-1"
          />
          <SendButton onSend={submit} disabled={draft.trim().length === 0} className="shrink-0" />
        </div>
      ) : null}
    </section>
  )
}

export { CollaborationStream }
export type { CollaborationKind, CollaborationMessage }
