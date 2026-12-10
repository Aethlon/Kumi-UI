import { useState } from "react"

import type { ConsentPreferences } from "@kumi/ui/consent-banner"
import { ConsentBanner } from "@kumi/ui/consent-banner"

function summarize(preferences: ConsentPreferences) {
  const on = (key: string) => (preferences[key] ? "on" : "off")
  return `Essential ${on("essential")} · Analytics ${on("analytics")} · Functional ${on("functional")} · Marketing ${on("marketing")}`
}

export default function ConsentBannerDemo() {
  const [status, setStatus] = useState("Awaiting choice")
  const [decided, setDecided] = useState(false)
  const [epoch, setEpoch] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <ConsentBanner
        key={epoch}
        badgeLabel="Privacy"
        onSavePreferences={(preferences) => {
          setStatus("Saved · " + summarize(preferences))
          setDecided(true)
        }}
        onAcceptAll={(preferences) => {
          setStatus("Accepted all · " + summarize(preferences))
          setDecided(true)
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        {decided ? (
          <button
            type="button"
            onClick={() => {
              setEpoch((value) => value + 1)
              setDecided(false)
              setStatus("Awaiting choice")
            }}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            Reset consent
          </button>
        ) : null}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {status}
        </span>
      </div>
    </div>
  )
}
