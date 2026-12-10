import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TerminalHeader, type TerminalHeaderStatus } from "@kumi/ui/terminal-header"

const STATUSES: TerminalHeaderStatus[] = ["running", "idle", "done", "error"]

export default function TerminalHeaderExample() {
  const [status, setStatus] = React.useState<TerminalHeaderStatus>("running")
  const [closed, setClosed] = React.useState(false)

  if (closed) {
    return (
      <div className="flex w-full max-w-xl flex-col gap-3">
        <p className="rounded-2xl border border-border/35 bg-card px-4 py-6 text-center text-sm font-normal text-muted-foreground">
          Terminal closed.
        </p>
        <Button type="button" size="sm" variant="secondary" onClick={() => setClosed(false)} className="min-h-9 self-start sm:min-h-7">
          Reopen terminal
        </Button>
      </div>
    )
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Terminal status">
        {STATUSES.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={status === value ? "default" : "secondary"}
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <TerminalHeader
        title="kumi — zsh"
        subtitle="~/grid"
        branch="main"
        status={status}
        onClose={() => setClosed(true)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Status: {status}
      </p>
    </div>
  )
}
