import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ActionRow } from "@kumi/ui/action-row"

export default function ActionRowExample() {
  const [status, setStatus] = React.useState("Unsaved changes")
  const [boxed, setBoxed] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Action row surface">
        <Button
          type="button"
          size="sm"
          variant={!boxed ? "default" : "secondary"}
          aria-pressed={!boxed}
          onClick={() => setBoxed(false)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Hairline
        </Button>
        <Button
          type="button"
          size="sm"
          variant={boxed ? "default" : "secondary"}
          aria-pressed={boxed}
          onClick={() => setBoxed(true)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Boxed
        </Button>
      </div>
      <ActionRow
        variant={boxed ? "boxed" : "default"}
        leading={
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-rx-amber"
            />
            <span className="truncate font-dotmatrix text-xs tracking-wider uppercase">
              {status}
            </span>
          </span>
        }
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStatus("Discarded")}
          className="min-h-9 sm:min-h-8"
        >
          Discard
        </Button>
        <Button
          type="button"
          onClick={() => setStatus("Saved - 08:42")}
          className="min-h-9 sm:min-h-8"
        >
          Save changes
        </Button>
      </ActionRow>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Status: {status}
      </p>
    </div>
  )
}
