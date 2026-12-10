import { useState } from "react"

import { TopBanner } from "@kumi/ui/top-banner"

type Tone = "default" | "brand" | "success" | "warning" | "error"

const COPY: Record<Tone, { badge: string; title: string; body: string }> = {
  default: {
    badge: "NOTICE",
    title: "Scheduled maintenance",
    body: "Search indexing pauses Sunday 02:00–03:00 UTC. Queries keep working from cache.",
  },
  brand: {
    badge: "NEW",
    title: "Kumi 0.4 is live",
    body: "Streaming answers and lattice telemetry ship in this release.",
  },
  success: {
    badge: "DONE",
    title: "Migration complete",
    body: "All 128 workspaces now run on the v2 store. Nothing left to move.",
  },
  warning: {
    badge: "SOON",
    title: "Certificate expires in 3 days",
    body: "Renew the relay certificate before Friday to keep agents connected.",
  },
  error: {
    badge: "OFFLINE",
    title: "Relay unreachable",
    body: "Two runs failed to connect. Check the relay status, then retry.",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function TopBannerDemo() {
  const [tone, setTone] = useState<Tone>("brand")
  const [dismissed, setDismissed] = useState(false)
  const [actioned, setActioned] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <TopBanner
        key={epoch}
        variant={tone}
        badgeLabel={COPY[tone].badge}
        title={COPY[tone].title}
        actionLabel="View changelog"
        onAction={() => setActioned(true)}
        onDismiss={() => setDismissed(true)}
      >
        {COPY[tone].body}
      </TopBanner>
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
              setActioned(false)
            }}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Restore banner
          </button>
        ) : null}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {dismissed
            ? "Banner dismissed"
            : actioned
              ? "Action pressed · changelog"
              : "Tone " + tone}
        </span>
      </div>
    </div>
  )
}
