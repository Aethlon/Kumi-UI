import * as React from "react"

import { CodeComposer, type CodeComposerPayload } from "@kumi/ui/code-composer"

export default function CodeComposerExample() {
  const [sent, setSent] = React.useState<CodeComposerPayload[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <CodeComposer
        defaultCode={"const total = items.reduce((sum, item) => sum + item.price, 0)"}
        onSubmit={(p) => setSent((c) => [...c, p])}
      />
      {sent.length ? (
        <ul className="flex flex-col gap-1" aria-label="Submitted code prompts">
          {sent.map((p, i) => (
            <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">
              [{p.language}] {p.prompt}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
