import * as React from "react"

import { LogExport } from "@kumi/ui/log-export"

const SAMPLES = [
  ["08:42:01 info worker-3 connected to queue", "08:42:04 success job #A013F finished in 412ms"].join("\n"),
  ["08:42:06 warn retrying request to api after timeout", "08:42:11 error upstream returned 503 for /feed"].join("\n"),
]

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

export default function LogExportExample() {
  const [sample, setSample] = React.useState(0)
  const [note, setNote] = React.useState("Nothing exported yet.")
  const sampleRef = React.useRef(0)
  const text = SAMPLES[sample] ?? ""

  const loop = useLivingLoop(() => {
    sampleRef.current = (sampleRef.current + 1) % SAMPLES.length
    setSample(sampleRef.current)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <pre
        key={sample}
        className="s02-pop-in max-h-32 overflow-y-auto overscroll-contain rounded-2xl border border-border/35 bg-card px-3.5 py-3 font-dotmatrix text-xs leading-relaxed whitespace-pre-wrap text-foreground/90 [overflow-wrap:anywhere] motion-reduce:animate-none"
      >
        {text}
      </pre>
      <div className="flex flex-wrap items-center gap-2">
        <LogExport
          text={text}
          filename={sample === 0 ? "worker.log" : "api.log"}
          onCopy={() => {
            loop.handOver()
            setNote("Copied " + String(text.length) + " chars to the clipboard.")
          }}
          onDownload={(payload, name) => {
            loop.handOver()
            setNote("Download started: " + name + " (" + String(payload.length) + " chars).")
          }}
        />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
