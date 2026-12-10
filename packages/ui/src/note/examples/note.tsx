import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Note } from "@kumi/ui/note"

type NoteVariant = "default" | "outline" | "quiet"

export default function NoteExample() {
  const [variant, setVariant] = React.useState<NoteVariant>("default")
  const [dismissedCount, setDismissedCount] = React.useState(0)
  const [showNote, setShowNote] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Note variant">
        {(["default", "outline", "quiet"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => {
              setVariant(value)
              setShowNote(true)
            }}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      {showNote ? (
        <Note
          key={variant}
          variant={variant}
          title="Runs pause when idle"
          dismissible
          onDismiss={() => {
            setDismissedCount((count) => count + 1)
            setShowNote(false)
          }}
        >
          A paused run keeps its checkpoints. Resume it any time from the
          run row without losing context.
        </Note>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setShowNote(true)}
          className="min-h-9 self-start sm:min-h-7"
        >
          Show note again
        </Button>
      )}
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} - dismissed {dismissedCount}x
      </p>
    </div>
  )
}
