import { useState } from "react"

import { Callout } from "@kumi/ui/callout"

type Tone = "default" | "info" | "success" | "warning" | "error"

const COPY: Record<Tone, { title: string; body: string }> = {
  default: {
    title: "Before you continue",
    body: "Review the import summary, then confirm the mapping once more.",
  },
  info: {
    title: "Indexing is incremental",
    body: "Unchanged files are skipped, so a warm cache finishes in seconds.",
  },
  success: {
    title: "Release published",
    body: "Version 0.4 is live and the changelog entry is linked from the release page.",
  },
  warning: {
    title: "Certificate expires soon",
    body: "The relay certificate expires in 3 days. Renew it before Friday.",
  },
  error: {
    title: "Sync relay unreachable",
    body: "Two runs failed to connect. Check the relay status, then retry.",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function CalloutDemo() {
  const [tone, setTone] = useState<Tone>("info")
  const [dismissed, setDismissed] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Callout
        key={epoch}
        variant={tone}
        title={COPY[tone].title}
        dismissible
        onDismiss={() => setDismissed(true)}
      >
        {COPY[tone].body}
      </Callout>
      <div className="flex flex-wrap items-center gap-2">
        {TONES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={tone === value}
            onClick={() => setTone(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        {dismissed ? (
          <button
            type="button"
            onClick={() => {
              setEpoch((value) => value + 1)
              setDismissed(false)
            }}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Restore callout
          </button>
        ) : null}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Tone " + tone}
        </span>
      </div>
    </div>
  )
}
