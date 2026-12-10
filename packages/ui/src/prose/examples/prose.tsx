import * as React from "react"

import { Prose } from "@kumi/ui/prose"

const SIZES = ["default", "sm", "lg"] as const

/* Living example helpers: a calm deterministic loop that pauses on hover or
   focus, hands over permanently on interaction, and never runs when the user
   prefers reduced motion. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

function useLivingLoop(steps: number, intervalMs = 2600) {
  const reduced = usePrefersReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (reduced || held || paused) return
    const id = window.setInterval(
      () => setStep((value) => (value + 1) % steps),
      intervalMs,
    )
    return () => window.clearInterval(id)
  }, [reduced, held, paused, steps, intervalMs])

  return {
    step: reduced ? 0 : step,
    reduced,
    held,
    handOver: () => setHeld(true),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    status: held ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "playing",
  }
}

export default function ProseDemo() {
  const loop = useLivingLoop(SIZES.length)
  const size = SIZES[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      className="flex w-full min-w-0 flex-col gap-3"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <Prose key={size} size={size} className="s02-overlay-in">
        <h2>Release notes</h2>
        <p>
          This build ships <strong>faster indexing</strong> and a calmer settings surface. Run{" "}
          <code>kumi sync</code> or read the <a href="#prose-demo">migration guide</a> before
          upgrading.
        </p>
        <ul>
          <li>Indexing is now incremental - unchanged files are skipped.</li>
          <li>Settings descriptions wrap at the measure instead of the stage edge.</li>
        </ul>
        <blockquote>Nothing here breaks existing configs; defaults only changed where they were wrong.</blockquote>
        <pre>
          <code>{`kumi sync --incremental\nkumi doctor`}</code>
        </pre>
      </Prose>
      <p className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Type {size}
      </p>
    </div>
  )
}
