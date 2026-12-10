import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LogExport } from "@kumi/ui/log-export"

const SAMPLES = [
  ["08:42:01 info worker-3 connected to queue", "08:42:04 success job #A013F finished in 412ms"].join("\n"),
  ["08:42:06 warn retrying request to api after timeout", "08:42:11 error upstream returned 503 for /feed"].join("\n"),
]

export default function LogExportExample() {
  const [sample, setSample] = React.useState(0)
  const [note, setNote] = React.useState("Nothing exported yet.")
  const text = SAMPLES[sample] ?? ""

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <pre className="max-h-32 overflow-y-auto rounded-2xl border border-border/35 bg-card px-3.5 py-3 font-dotmatrix text-xs leading-relaxed whitespace-pre-wrap text-foreground/90 [overflow-wrap:anywhere]">
        {text}
      </pre>
      <div className="flex flex-wrap items-center gap-2">
        <LogExport
          text={text}
          filename={sample === 0 ? "worker.log" : "api.log"}
          onCopy={() => setNote("Copied " + String(text.length) + " chars to the clipboard.")}
          onDownload={(payload, name) => setNote("Download started: " + name + " (" + String(payload.length) + " chars).")}
        />
        <Button
          type="button"
          size="sm"
          variant="ghost"
          onClick={() => setSample((value) => (value + 1) % SAMPLES.length)}
          className="min-h-9 sm:min-h-7"
        >
          Switch payload
        </Button>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
