import { useState } from "react"

import { StickyBanner } from "@kumi/ui/sticky-banner"

type Tone = "default" | "brand" | "success" | "warning" | "error"

const COPY: Record<Tone, { badge: string; title: string; body: string }> = {
  default: {
    badge: "PINNED",
    title: "You're editing a shared doc",
    body: "Two teammates are here now. Changes sync as you type.",
  },
  brand: {
    badge: "LIVE",
    title: "Run #2048 is streaming",
    body: "Vector search is in progress — results land below as they arrive.",
  },
  success: {
    badge: "DONE",
    title: "Deploy finished",
    body: "v0.4.2 is serving traffic. Error rate is back to baseline.",
  },
  warning: {
    badge: "PAUSED",
    title: "Autopilot paused",
    body: "The budget guard tripped at $48 of $50. Resume when ready.",
  },
  error: {
    badge: "OFFLINE",
    title: "Connection lost",
    body: "Reconnecting to the relay… edits keep saving locally meanwhile.",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function StickyBannerDemo() {
  const [tone, setTone] = useState<Tone>("brand")
  const [dismissed, setDismissed] = useState(false)
  const [actioned, setActioned] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="max-h-44 w-full min-w-0 overflow-y-auto rounded-2xl border border-border/35 bg-background/85">
        <StickyBanner
          key={epoch}
          variant={tone}
          badgeLabel={COPY[tone].badge}
          title={COPY[tone].title}
          actionLabel="Jump to run"
          onAction={() => setActioned(true)}
          onDismiss={() => setDismissed(true)}
        >
          {COPY[tone].body}
        </StickyBanner>
        <div className="flex flex-col gap-2 p-4 text-sm font-normal text-muted-foreground">
          <p>Scroll inside this panel — the banner stays pinned to the top edge.</p>
          <p>First results stream in above the fold in a few seconds.</p>
          <p>Completed steps dim as the run advances. Nothing to do here yet.</p>
          <p>Scroll to the end to see the banner hold its position.</p>
          <p>Dismiss it and the content below simply moves up.</p>
        </div>
      </div>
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
              ? "Action pressed · jump to run"
              : "Tone " + tone}
        </span>
      </div>
    </div>
  )
}
