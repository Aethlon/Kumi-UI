import * as React from "react"

import { CompactComposer } from "@kumi/ui/compact-composer"

export default function CompactComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CompactComposer label="Handoff note" onSubmit={(text) => setSent((c) => [...c, text])} />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Sent messages">
          {sent.map((line, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
