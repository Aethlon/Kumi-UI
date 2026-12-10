import * as React from "react"

import { CopyButton } from "@kumi/ui/copy-button"

type CopyButtonProps = React.ComponentProps<typeof CopyButton>

const PRESETS: {
  value: string
  text: string
  variant: NonNullable<CopyButtonProps["variant"]>
  size: NonNullable<CopyButtonProps["size"]>
  buttonLabel?: string
  copiedLabel?: string
}[] = [
  {
    value: "outline",
    text: "npm install @kumi/ui",
    variant: "outline",
    size: "default",
  },
  {
    value: "secondary",
    text: "AETHLON-02 / REV 2.4.0",
    variant: "secondary",
    size: "default",
  },
  {
    value: "ghost",
    text: "skipped telemetry",
    variant: "ghost",
    size: "sm",
    buttonLabel: "Copy payload",
    copiedLabel: "Payload copied",
  },
]

/* Living preview: the demo cycles its presets on a calm deterministic loop.
   It pauses on hover/focus, hands over on the first interaction and stays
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

export default function CopyButtonDemo() {
  const [index, setIndex] = React.useState(0)
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % PRESETS.length))
  const active = PRESETS[index]

  return (
    <div {...loop.props} className="grid justify-items-center gap-4">
      <CopyButton
        key={active.value}
        variant={active.variant}
        size={active.size}
        text={active.text}
        label={active.buttonLabel}
        copiedLabel={active.copiedLabel}
        onCopy={() => setLastCopied(active.text)}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {lastCopied ? `LAST: ${lastCopied}` : "NOTHING COPIED YET"}
      </p>
    </div>
  )
}
