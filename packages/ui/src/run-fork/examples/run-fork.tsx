import * as React from "react"

import { RunFork } from "@kumi/ui/run-fork"

/** Calm autoplay: pauses on hover/focus, hands over permanently on interaction. */
function useLivingLoop(tick: () => void, intervalMs = 2600) {
  const [reduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const autoplay = !reduceMotion && !paused && !engaged
  const tickRef = React.useRef(tick)

  React.useEffect(() => {
    tickRef.current = tick
  }, [tick])

  React.useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [autoplay, intervalMs])

  return {
    autoplay,
    interactionProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: () => setEngaged(true),
    },
  }
}

export default function RunForkDemo() {
  const [log, setLog] = React.useState("Nothing forked yet — the original run is untouched.")
  const demoRef = React.useRef<HTMLDivElement>(null)
  const { autoplay, interactionProps } = useLivingLoop(() => {
    demoRef.current?.querySelector<HTMLButtonElement>('button[data-slot="button"]')?.click()
  })

  return (
    <div
      ref={demoRef}
      data-autoplay={autoplay}
      className="flex w-full max-w-lg flex-col gap-3"
      {...interactionProps}
    >
      <RunFork
        sourceLabel="Settings consolidation"
        sourceBranch="main"
        sourceCheckpoint="cp_42"
        defaultBranchName="settings-alt-layout"
        onFork={(name) => setLog(`Forking ${name} from cp_42…`)}
        onForked={(name) => setLog(`Forked ${name} — it now runs independently.`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
