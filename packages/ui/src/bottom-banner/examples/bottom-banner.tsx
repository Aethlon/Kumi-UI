import { useState } from "react"

import { BottomBanner } from "@kumi/ui/bottom-banner"

type Tone = "default" | "brand" | "success" | "warning" | "error"

const COPY: Record<Tone, { badge: string; title: string; body: string }> = {
  default: {
    badge: "NOTICE",
    title: "You're viewing a preview",
    body: "Changes here don't save until you publish the workspace.",
  },
  brand: {
    badge: "BETA",
    title: "Try lattice telemetry",
    body: "The new run matrix is open to this workspace for two weeks.",
  },
  success: {
    badge: "SAVED",
    title: "All changes saved",
    body: "Draft v9 was published just now. The link is ready to share.",
  },
  warning: {
    badge: "SOON",
    title: "Storage at 92%",
    body: "Artifacts older than 90 days will be archived next Monday.",
  },
  error: {
    badge: "FAILED",
    title: "Publish failed",
    body: "The registry rejected v9. Reconnect, then publish again.",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function BottomBannerDemo() {
  const [tone, setTone] = useState<Tone>("brand")
  const [dismissed, setDismissed] = useState(false)
  const [actioned, setActioned] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <BottomBanner
        key={epoch}
        variant={tone}
        badgeLabel={COPY[tone].badge}
        title={COPY[tone].title}
        actionLabel="Open settings"
        onAction={() => setActioned(true)}
        onDismiss={() => setDismissed(true)}
      >
        {COPY[tone].body}
      </BottomBanner>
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
              ? "Action pressed · settings"
              : "Tone " + tone}
        </span>
      </div>
    </div>
  )
}
