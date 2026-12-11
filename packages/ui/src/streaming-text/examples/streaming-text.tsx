import * as React from "react"

import { StreamingText } from "@kumi/ui/streaming-text"

const TEXT =
  "I reused the existing design tokens and consolidated the settings layout. Type checking passed on the first run, so the patch is ready for review."

/* Living preview: the stream loops through StreamingText's own `loop`, which
   pauses between cycles on hover/focus. Any pointer or key interaction hands
   the demo over permanently (`loop` off, so the current stream finishes and
   stays), and reduced motion renders the full line statically. */
export default function StreamingTextDemo() {
  const [handedOver, setHandedOver] = React.useState(false)
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  const looping = !handedOver

  return (
    <div
      data-autoplay={handedOver ? "handed-over" : reduceMotion ? "static" : "on"}
      onPointerDown={() => setHandedOver(true)}
      onClick={() => setHandedOver(true)}
      onKeyDown={() => setHandedOver(true)}
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4"
    >
      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal leading-relaxed text-foreground">
          <StreamingText
            text={TEXT}
            speed={14}
            chunk={2}
            startDelay={300}
            loop={looping}
            loopDelayMs={2600}
          />
        </p>
        <div className="mt-3 flex items-center gap-2 font-dotmatrix text-[0.7rem] tracking-wide uppercase">
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-brand motion-reduce:animate-none" />
          <span className="text-brand">
            {handedOver ? "streaming · handed over" : "streaming · loop"}
          </span>
        </div>
      </div>
      <div className="rounded-xl bg-muted/30 px-4 py-3">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          <span className="text-foreground">$</span>{" "}
          <StreamingText
            text="bun run typecheck · 0 errors"
            cursor="block"
            speed={90}
            chunk={1}
            startDelay={500}
            reveal="words"
            loop={looping}
          />
        </p>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The caret is an eased opacity breathe; hover or focus holds the loop, the first
        interaction hands the demo over for good, and reduced motion shows the full line
        with no caret.
      </p>
    </div>
  )
}
