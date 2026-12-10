import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Callout } from "@kumi/ui/callout"

type Tone = "default" | "info" | "success" | "warning" | "error"

const COPY: Record<Tone, { title: string; body: string }> = {
  default: {
    title: "Before you continue",
    body: "Review the import summary, then confirm the mapping once more.",
  },
  info: {
    title: "Indexing is incremental",
    body: "Unchanged files are skipped, so a warm cache finishes in seconds.",
  },
  success: {
    title: "Release published",
    body: "Version 0.4 is live and the changelog entry is linked from the release page.",
  },
  warning: {
    title: "Certificate expires soon",
    body: "The relay certificate expires in 3 days. Renew it before Friday.",
  },
  error: {
    title: "Sync relay unreachable",
    body: "Two runs failed to connect. Check the relay status, then retry.",
  },
}

const TONES: Tone[] = ["info", "success", "warning", "error", "default"]

/* Living preview: a calm deterministic loop of the primary state. It pauses
   on hover/focus, hands over permanently on the first interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduced =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduced) return
    const id = window.setInterval(() => stepRef.current(), delay)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reduced, delay])

  return {
    handedOver,
    takeOver: () => setHandedOver(true),
    props: {
      "data-autoplay": handedOver
        ? "handed-over"
        : reduced
          ? "static"
          : paused
            ? "paused"
            : "running",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocus: () => setPaused(true),
      onBlur: () => setPaused(false),
      onPointerDown: () => setHandedOver(true),
      onClick: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function CalloutDemo() {
  const [tone, setTone] = React.useState<Tone>("info")
  const [epoch, setEpoch] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(false)
  const loop = useLivingLoop(() =>
    setTone((current) => TONES[(TONES.indexOf(current) + 1) % TONES.length]),
  )

  return (
    <div {...loop.props} className="flex w-full min-w-0 flex-col gap-2">
      <Callout
        key={epoch}
        variant={tone}
        title={COPY[tone].title}
        dismissible
        onDismiss={() => {
          loop.takeOver()
          setDismissed(true)
        }}
      >
        {COPY[tone].body}
      </Callout>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {dismissed ? "Callout dismissed" : "Tone / " + tone}
        </span>
        {dismissed ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setDismissed(false)
              setEpoch((value) => value + 1)
            }}
          >
            Restore
          </Button>
        ) : null}
      </div>
    </div>
  )
}
