import * as React from "react"

import { DraftComposer, type DraftComposerPayload, type DraftSaveState } from "@kumi/ui/draft-composer"

export default function DraftComposerExample() {
  const [log, setLog] = React.useState<string[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <DraftComposer
        onSaveStateChange={(s: DraftSaveState) => setLog((c) => [...c.slice(-3), `state: ${s}`])}
        onSave={(p: DraftComposerPayload) => setLog((c) => [...c, `saved: ${p.title || "(untitled)"}`])}
        onDiscard={() => setLog((c) => [...c, "discarded"])}
      />
      {log.length ? (
        <ul className="flex flex-col gap-1" aria-label="Draft activity">
          {log.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
