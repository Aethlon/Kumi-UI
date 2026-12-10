import { useState } from "react"

import { InlineBanner } from "@kumi/ui/inline-banner"

type Tone = "default" | "brand" | "success" | "warning" | "error"

const COPY: Record<Tone, { badge: string; title: string; body: string }> = {
  default: {
    badge: "DRAFT",
    title: "This page is a draft",
    body: "Only workspace members can see it until you publish. Links keep working.",
  },
  brand: {
    badge: "TIP",
    title: "Keyboard first",
    body: "Press the command key to jump between runs without touching the mouse.",
  },
  success: {
    badge: "SAVED",
    title: "Profile updated",
    body: "Your display name and avatar will appear on the next reply you send.",
  },
  warning: {
    badge: "CHECK",
    title: "Two fields need attention",
    body: "The billing email and region below still need values before you continue.",
  },
  error: {
    badge: "ERROR",
    title: "Couldn't save your changes",
    body: "The workspace is read-only right now. Your edits are kept locally — retry in a minute.",
  },
}

const TONES = Object.keys(COPY) as Tone[]

export default function InlineBannerDemo() {
  const [tone, setTone] = useState<Tone>("warning")
  const [dismissed, setDismissed] = useState(false)
  const [actioned, setActioned] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <InlineBanner
        key={epoch}
        variant={tone}
        badgeLabel={COPY[tone].badge}
        title={COPY[tone].title}
        dismissible
        actionLabel="Review fields"
        onAction={() => setActioned(true)}
        onDismiss={() => setDismissed(true)}
      >
        {COPY[tone].body}
      </InlineBanner>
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
              ? "Action pressed · review"
              : "Tone " + tone}
        </span>
      </div>
    </div>
  )
}
