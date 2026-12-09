import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { StreamingText } from "@kumi/ui/streaming-text"

const TEXT =
  "I reused the existing design tokens and consolidated the settings layout. Type checking passed on the first run, so the patch is ready for review."

export default function StreamingTextDemo() {
  const [run, setRun] = React.useState(0)
  const [done, setDone] = React.useState(false)

  return (
    <div className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-4">
      <div className="rounded-xl bg-card p-4 shadow-[var(--shadow-surface)]">
        <p className="text-sm font-normal leading-relaxed text-foreground">
          <StreamingText
            key={run}
            text={TEXT}
            speed={14}
            chunk={2}
            startDelay={300}
            onComplete={() => setDone(true)}
          />
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-dotmatrix text-[0.7rem] tracking-wide uppercase">
            <span
              aria-hidden
              className={
                done
                  ? "size-1.5 rounded-full bg-muted-foreground"
                  : "s02-breathe size-1.5 rounded-full bg-brand"
              }
            />
            <span className={done ? "text-muted-foreground" : "text-brand"}>
              {done ? "complete" : "streaming"}
            </span>
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setDone(false)
              setRun((value) => value + 1)
            }}
            className="gap-1.5 text-muted-foreground"
          >
            <ArrowClockwise size={14} weight="light" />
            Replay
          </Button>
        </div>
      </div>
      <div className="rounded-xl bg-muted/30 px-4 py-3">
        <p className="font-dotmatrix text-xs text-muted-foreground">
          <span className="text-foreground">$</span>{" "}
          <StreamingText
            key={`terminal-${run}`}
            text="bun run typecheck · 0 errors"
            cursor="block"
            speed={26}
            chunk={1}
            startDelay={500}
          />
        </p>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        The caret is an eased opacity breathe; reduced-motion users see the full
        text immediately with no caret.
      </p>
    </div>
  )
}
