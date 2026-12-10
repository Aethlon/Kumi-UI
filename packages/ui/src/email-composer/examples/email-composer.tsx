import * as React from "react"

import { EmailComposer, type EmailComposerPayload } from "@kumi/ui/email-composer"

export default function EmailComposerExample() {
  const [log, setLog] = React.useState<string[]>([])
  function record(kind: string, p: EmailComposerPayload) {
    setLog((c) => [...c, `${kind}: ${p.to || "(no recipient)"} \u00b7 ${p.subject || "(no subject)"}`])
  }
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <EmailComposer
        onSubmit={(p) => record("sent", p)}
        onSaveDraft={(p) => record("draft", p)}
        onDiscard={() => setLog((c) => [...c, "discarded"])}
      />
      {log.length ? (
        <ul className="flex flex-col gap-1" aria-label="Email activity">
          {log.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
