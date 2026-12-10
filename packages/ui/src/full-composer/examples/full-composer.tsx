import * as React from "react"

import { FullComposer, type FullComposerPayload } from "@kumi/ui/full-composer"

export default function FullComposerExample() {
  const [sent, setSent] = React.useState<FullComposerPayload[]>([])
  const [streaming, setStreaming] = React.useState(false)
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <FullComposer
        streaming={streaming}
        onStop={() => setStreaming(false)}
        onSubmit={(p) => { setSent((c) => [...c, p]); setStreaming(true) }}
      />
      <div className="flex flex-wrap items-center gap-2 px-1">
        <button
          type="button"
          className="rounded-md border border-border/35 bg-card px-2 py-1 font-dotmatrix text-[0.7rem] text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          onClick={() => setStreaming((s) => !s)}
        >
          {streaming ? "STOP STREAM" : "SIMULATE STREAM"}
        </button>
      </div>
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.mode} \u00b7 {p.attachments.length} file{p.attachments.length === 1 ? "" : "s"}] {p.text}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
