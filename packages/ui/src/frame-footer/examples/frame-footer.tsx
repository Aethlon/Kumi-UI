import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameFooter } from "@kumi/ui/frame-footer"
import { Plus } from "@phosphor-icons/react"

export default function FrameFooterExample() {
  const [count, setCount] = React.useState(2)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]">
        <p className="px-4 py-3 text-sm font-normal text-muted-foreground">
          Panel body above the strip. The footer action updates the meta count.
        </p>
        <FrameFooter
          meta={`${count} items · saved`}
          actions={
            <Button
              type="button"
              size="sm"
              aria-label="Add item"
              onClick={() => setCount((value) => value + 1)}
              className="min-h-9 sm:min-h-7"
            >
              <Plus data-icon="inline-start" weight="light" />
              Add
            </Button>
          }
        >
          <span className="text-sm font-normal">3 runs queued</span>
        </FrameFooter>
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-background">
        <FrameFooter variant="quiet" size="sm" meta="quiet strip">
          <span className="text-xs font-normal text-muted-foreground">No rule · no fill</span>
        </FrameFooter>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Count {count}
      </p>
    </div>
  )
}
