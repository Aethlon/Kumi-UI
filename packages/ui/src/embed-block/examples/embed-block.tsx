import * as React from "react"

import { EmbedBlock } from "@kumi/ui/embed-block"
import { useDemoValues } from "@kumi/ui/playground"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

export function EmbedBlockExample() {
  const v = useDemoValues<{ aspect: "16/9" | "4/3" | "21/9"; variant: "default" | "quiet" }>("embed-block")
  const [playing, setPlaying] = React.useState(false)
  const loop = useLivingLoop(() => setPlaying((current) => !current))

  /* A playground change is a user interaction too: hand over so the loop
     never fights the Customize dock below the stage. */
  const seen = React.useRef(`${v.aspect}:${v.variant}`)
  React.useEffect(() => {
    const next = `${v.aspect}:${v.variant}`
    if (seen.current !== next) {
      seen.current = next
      loop.handOver()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v.aspect, v.variant])

  const readout = playing ? "PLAYING" : `READY · ${v.aspect.replace("/", ":")}`

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 flex-1 flex-col gap-3">
      <EmbedBlock
        variant={v.variant}
        aspect={v.aspect}
        title="Agent run walkthrough — embeds at section scale"
        host="youtube.com"
        meta="12:04"
        provider="YouTube"
        playing={playing}
        onPlayingChange={(next) => {
          loop.handOver()
          setPlaying(next)
        }}
        onOpen={() => loop.handOver()}
      />

      <p
        aria-live="polite"
        className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground uppercase tabular-nums"
      >
        {readout}
      </p>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Press play to toggle the embed state, or use Open in the caption row.
        Change the aspect in the Customize dock below the stage.
      </p>

      <EmbedBlock
        variant="quiet"
        aspect="4/3"
        title="Motion study · quiet frame, link open"
        host="vimeo.com"
        provider="Vimeo"
        href="https://example.com/vimeo/motion-study"
      />
    </div>
  )
}

export default EmbedBlockExample
