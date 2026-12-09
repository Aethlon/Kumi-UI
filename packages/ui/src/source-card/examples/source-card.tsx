import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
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
  const [run, setRun] = React.useState(0)
  const [visible, setVisible] = React.useState(1)

  React.useEffect(() => {
    if (visible >= SOURCES.length) return
    const timer = window.setTimeout(
      () => setVisible((value) => Math.min(SOURCES.length, value + 1)),
      700
    )
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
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
      <div key={run} className="flex min-w-0 flex-col gap-2">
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
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {visible}/{SOURCES.length} sources retrieved
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setVisible(1)
            setRun((value) => value + 1)
          }}
          className="gap-1.5 text-muted-foreground"
        >
          <ArrowClockwise size={14} weight="light" />
          Rerun
        </Button>
      </div>
    </div>
  )
}
