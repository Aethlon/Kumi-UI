import * as React from "react"

import { Button } from "@kumi/ui/button"
import { QuoteReply } from "@kumi/ui/quote-reply"

const QUOTE =
  "Let's move the launch to Thursday — the registry lag is fixed, but I want one clean day of soak before we announce."

export default function QuoteReplyDemo() {
  const [attached, setAttached] = React.useState(true)
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3">
      <div className="min-h-16 rounded-xl bg-card p-3 shadow-[var(--shadow-surface)]">
        {attached ? (
          <QuoteReply
            key={run}
            author="Maya Chen"
            text={QUOTE}
            onRemove={() => setAttached(false)}
          />
        ) : (
          <p className="px-1 py-2 text-sm font-normal text-muted-foreground">
            Reply context removed.
          </p>
        )}
        <p className="mt-2.5 px-1 text-sm font-normal text-foreground">
          Agreed — Thursday morning, after the overnight metrics check.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setAttached(true)
            setRun((value) => value + 1)
          }}
        >
          {attached ? "Re-attach quote" : "Quote message"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={!attached}
          onClick={() => setAttached(false)}
          className="text-muted-foreground"
        >
          Clear
        </Button>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The quote carries a hairline rail and an author label; the remove target
        is 36px tall on touch.
      </p>
    </div>
  )
}
