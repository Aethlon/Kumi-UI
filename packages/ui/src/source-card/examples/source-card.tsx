import * as React from "react"

import { InlineCitation, SourceCard } from "@kumi/ui/source-card"

const SOURCES = [
  {
    title: "Relay telemetry handbook",
    url: "https://example.com/telemetry",
    snippet:
      "Heartbeats arrive every 30 seconds; two consecutive misses mark a relay offline.",
  },
  {
    title: "Vector search: scoring",
    url: "https://example.com/vector/scoring",
    snippet:
      "Relevance is cosine similarity with a recency decay of 0.02 per hour.",
  },
  {
    title: "Incident 0420 postmortem",
    url: "https://example.com/incidents/0420",
    snippet: "Archive mirroring lagged for 40 minutes behind the console.",
  },
]

export default function SourceCardDemo() {
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const [step, setStep] = React.useState(0)
  const visible = reduced ? SOURCES.length : (step % SOURCES.length) + 1

  // Calm autoplay: retrieve the next source every 2.6s, then cycle back to
  // the first. Pauses on hover/focus, hands over permanently on the first
  // pointer/click interaction, and shows all sources statically under
  // prefers-reduced-motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(
      () => setStep((value) => value + 1),
      2600
    )
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDownCapture={() => setStopped(true)}
      onClickCapture={() => setStopped(true)}
    >
      <p className="px-1 text-sm font-normal text-foreground">
        Heartbeats run every 30 seconds
        <InlineCitation
          index={1}
          title={SOURCES[0].title}
          url={SOURCES[0].url}
          snippet={SOURCES[0].snippet}
        />
        and relevance decays hourly
        <InlineCitation
          index={2}
          title={SOURCES[1].title}
          url={SOURCES[1].url}
          snippet={SOURCES[1].snippet}
        />
        .
      </p>
      <div className="flex min-w-0 flex-col gap-2">
        {SOURCES.slice(0, visible).map((source, index) => (
          <SourceCard
            key={source.url}
            index={index + 1}
            title={source.title}
            url={source.url}
            snippet={source.snippet}
            className="max-w-full"
          />
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-1">
        <span
          aria-live="polite"
          className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
        >
          {visible}/{SOURCES.length} sources retrieved
        </span>
      </div>
    </div>
  )
}
