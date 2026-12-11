import * as React from "react"

import { BriefCard, type BriefStatus } from "@kumi/ui/brief-card"

/* Living preview: cycles the first brief ready -> shared -> draft on a 2.6s
   loop. Pauses on hover/focus, hands over permanently on the first
   interaction, and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STATUSES: BriefStatus[] = ["ready", "shared", "draft"]

export default function BriefCardExample() {
  const [opened, setOpened] = React.useState(0)
  const [last, setLast] = React.useState("none")
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() =>
    setStage((value) => (value + 1) % STATUSES.length),
  )

  function record(name: string) {
    loop.handOver()
    setOpened((value) => value + 1)
    setLast(name)
  }

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <BriefCard
        title="Launch decision brief"
        context="For the Monday product council"
        headline="Ship the pricing change behind a flag this week."
        points={[
          "Flag at 10% first, then ramp on metrics.",
          "Rollback is a single toggle.",
          "Support is briefed for the top five questions.",
        ]}
        status={STATUSES[stage % STATUSES.length]}
        meta="Mina Rao · Mon 09:00 · Council"
        onOpen={() => record("launch brief")}
      />
      <BriefCard
        title="Hiring freeze note"
        context="For team leads"
        headline="Hiring pauses until March; backfills exempt."
        status="draft"
        meta="People ops · Tue"
        onOpen={() => record("hiring note")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Opened: {opened} · Last: {last}
      </p>
    </div>
  )
}
