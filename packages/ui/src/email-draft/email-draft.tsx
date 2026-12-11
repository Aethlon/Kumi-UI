import * as React from "react"
import {
  EnvelopeSimpleIcon as EnvelopeSimple,
  PaperclipIcon as Paperclip,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  XIcon as X,
} from "@kumi/icons"

import { AgentStatusPill, AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { cn } from "@kumi/utils"

function EmailDraft({
  recipients = ["ops@aethlon.xyz", "incident-team@aethlon.xyz"],
  subject = "Post-incident summary: RELAY-0420 backoff fix",
  initialBody = "Hi team,\n\nWe deployed the bounded retry cap across eu-west ingress. P95 latency has returned to 210 ms with zero dropped spans.\n\nBest,\nAtlas",
  initialAttachments = ["trace-A013F.json"],
  onSend,
  className,
}: {
  recipients?: string[]
  subject?: string
  initialBody?: string
  initialAttachments?: string[]
  onSend?: (payload: { to: string; body: string; attachments: string[] }) => void
  className?: string
}) {
  const [recipientIdx, setRecipientIdx] = React.useState(0)
  const [tone, setTone] = React.useState<"Direct" | "Warm">("Direct")
  const [body, setBody] = React.useState(initialBody)
  const [attachments, setAttachments] = React.useState(initialAttachments)
  const [status, setStatus] = React.useState<"editing" | "sent" | "discarded">("editing")

  const to = recipients[recipientIdx] ?? recipients[0]

  if (status !== "editing") {
    return (
      <div
        data-slot="email-draft"
        data-state={status}
        data-open="true"
        role="status"
        className={cn(
          "s02-pop-in flex w-full max-w-lg items-center justify-between gap-3 rounded-2xl bg-card px-4 py-3 text-sm shadow-[var(--shadow-card)]",
          className,
        )}
      >
        <span className="truncate text-muted-foreground">
          {status === "sent" ? `Sent to ${to}` : "Draft discarded"}
        </span>
        <Button size="xs" variant="ghost" onClick={() => setStatus("editing")}>
          Undo
        </Button>
      </div>
    )
  }

  return (
    <AgentSurface
      data-slot="email-draft"
      aria-label="Email draft"
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<EnvelopeSimple size={15} weight="light" className="text-foreground" aria-hidden />}
        title={subject}
        right={
          <div className="inline-flex rounded-md bg-muted/45 p-0.5">
            {(["Direct", "Warm"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tone === t}
                onClick={() => setTone(t)}
                className={cn(
                  "inline-flex min-h-11 min-w-11 items-center justify-center rounded px-2.5 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-7 sm:min-w-0",
                  tone === t ? "bg-card text-foreground shadow-[var(--shadow-surface)]" : "text-muted-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/25 pb-2 text-xs">
        <button
          type="button"
          onClick={() => setRecipientIdx((i) => (i + 1) % recipients.length)}
          className="inline-flex min-h-11 items-center rounded-md px-1 font-dotmatrix text-foreground underline decoration-border underline-offset-4 transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-7"
        >
          TO: {to}
        </button>
        <AgentStatusPill status="waiting" label="Draft ready" />
      </div>

      <Textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} aria-label="Email body" />

      {attachments.length > 0 ? (
        <div className="s02-list-in flex flex-wrap gap-1.5">
          {attachments.map((file) => (
            <span
              key={file}
              className="inline-flex items-center gap-1.5 rounded-md bg-muted/50 py-1 pr-1.5 pl-2 font-dotmatrix text-[0.65rem] text-foreground"
            >
              <Paperclip size={11} weight="light" aria-hidden />
              {file}
              <button
                type="button"
                aria-label={`Remove ${file}`}
                onClick={() => setAttachments((prev) => prev.filter((item) => item !== file))}
                className="inline-flex size-11 items-center justify-center rounded text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none select-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:size-7"
              >
                <X size={11} weight="light" />
              </button>
            </span>
          ))}
        </div>
      ) : null}

      <div className="flex justify-end gap-2">
        <Button size="sm" variant="ghost" onClick={() => setStatus("discarded")}>
          Discard
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setStatus("sent")
            onSend?.({ to, body, attachments })
          }}
          className="gap-1.5"
        >
          <PaperPlaneTilt size={13} weight="light" aria-hidden />
          Send
        </Button>
      </div>
    </AgentSurface>
  )
}

export { EmailDraft }
