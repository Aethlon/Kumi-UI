import * as React from "react"

import { SnippetBar } from "@kumi/ui/snippet-bar"
import { Button } from "@kumi/ui/button"

const CODE = "export const easeSnappy = [0.25, 1, 0.5, 1]"

export default function SnippetBarDemo() {
  const [dismissed, setDismissed] = React.useState(false)
  const [inserted, setInserted] = React.useState(0)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <SnippetBar
        title="Ease token"
        code={CODE}
        language="ts"
        dismissed={dismissed}
        onDismiss={() => setDismissed(true)}
        onInsert={() => setInserted((n) => n + 1)}
      />
      {dismissed ? (
        <Button size="sm" variant="secondary" className="w-fit" onClick={() => setDismissed(false)}>
          Undo dismiss
        </Button>
      ) : null}
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        inserted {inserted} time{inserted === 1 ? "" : "s"}
      </p>
    </div>
  )
}
