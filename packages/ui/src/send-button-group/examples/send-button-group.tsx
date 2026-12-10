import * as React from "react"

import { SendButtonGroup } from "@kumi/ui/send-button-group"
import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"

export default function SendButtonGroupDemo() {
  const [log, setLog] = React.useState<string[]>([])
  const [loading, setLoading] = React.useState(false)
  const [disabled, setDisabled] = React.useState(false)

  function sendNow() {
    setLog((current) => [`Sent now · ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`, ...current].slice(0, 3))
  }
  function schedule() {
    setLog((current) => [`Scheduled for 09:00 · queued`, ...current].slice(0, 3))
  }
  return (
    <div className="grid w-full max-w-lg gap-3">
      <div className="flex flex-wrap items-start gap-3">
        <SendButtonGroup
          disabled={disabled}
          loading={loading}
          onSend={() => {
            setLoading(true)
            window.setTimeout(() => {
              setLoading(false)
              sendNow()
            }, 700)
          }}
          onSchedule={schedule}
        />
        <span className="flex items-center gap-2 pt-1.5 text-xs font-normal text-muted-foreground">
          Queue
          <Badge variant="secondary" className="font-dotmatrix">
            {log.length}
          </Badge>
        </span>
      </div>
      {log.length > 0 ? (
        <ul className="grid gap-1" aria-live="polite">
          {log.map((entry, index) => (
            <li
              key={`${entry}-${index}`}
              className="rounded-lg border border-border/35 bg-card px-3 py-1.5 font-dotmatrix text-xs text-muted-foreground"
            >
              {entry}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">Send now, or open the chevron to schedule for later.</p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" aria-pressed={loading} onClick={() => setLoading((v) => !v)}>
          {loading ? "Stop loading" : "Simulate loading"}
        </Button>
        <Button type="button" variant="outline" size="sm" aria-pressed={disabled} onClick={() => setDisabled((v) => !v)}>
          {disabled ? "Enable send" : "Disable send"}
        </Button>
      </div>
    </div>
  )
}
