import { useState } from "react"

import { AnnouncementBar } from "@kumi/ui/announcement-bar"

type Tone = "default" | "brand" | "success" | "warning" | "error"

const COPY: Record<Tone, { badge: string; title: string; body: string; link: string }> = {
  default: {
    badge: "NOTE",
    title: "Office closed Friday",
    body: "Support replies resume Monday morning.",
    link: "Holiday hours",
  },
  brand: {
    badge: "NEW",
    title: "Kumi 0.4 is here",
    body: "Streaming answers and lattice telemetry, in one release.",
    link: "See what's new",
  },
  success: {
    badge: "LIVE",
    title: "All systems go",
    body: "Every region is healthy after this morning's rollout.",
    link: "Status page",
  },
  warning: {
    badge: "SOON",
    title: "Maintenance Sunday",
    body: "Search pauses 02:00–03:00 UTC while we reindex.",
    link: "Maintenance window",
  },
  error: {
    badge: "ALERT",
    title: "Some runs are failing",
    body: "We're investigating relay timeouts in eu-west.",
    link: "Incident updates",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function AnnouncementBarDemo() {
  const [tone, setTone] = useState<Tone>("brand")
  const [dismissed, setDismissed] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <AnnouncementBar
        key={epoch}
        variant={tone}
        badgeLabel={COPY[tone].badge}
        title={COPY[tone].title}
        linkLabel={COPY[tone].link}
        onLinkPress={() => setPressed(true)}
        onDismiss={() => setDismissed(true)}
      >
        {COPY[tone].body}
      </AnnouncementBar>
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
              setPressed(false)
            }}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Restore announcement
          </button>
        ) : null}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {dismissed
            ? "Announcement dismissed"
            : pressed
              ? "Link pressed"
              : "Tone " + tone}
        </span>
      </div>
    </div>
  )
}
