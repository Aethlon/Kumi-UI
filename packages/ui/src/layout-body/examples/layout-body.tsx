import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutHeader } from "@kumi/ui/layout-header"
import { CheckCircle, CircleNotch } from "@phosphor-icons/react"

const ROWS = [
  { id: "#A013F", label: "Nightly eval passed", done: true },
  { id: "#A0140", label: "Retrieval probe running", done: false },
  { id: "#A0141", label: "Judge rubric synced", done: true },
  { id: "#A0142", label: "Trace export queued", done: false },
  { id: "#A0143", label: "Cost report generated", done: true },
  { id: "#A0144", label: "Context compaction scheduled", done: false },
]

export default function LayoutBodyExample() {
  const [scroll, setScroll] = React.useState(true)
  const [compact, setCompact] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div role="group" aria-label="Body options" className="flex flex-wrap gap-1.5">
        <Button
          type="button"
          size="sm"
          variant={scroll ? "default" : "secondary"}
          aria-pressed={scroll}
          onClick={() => setScroll((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Scroll
        </Button>
        <Button
          type="button"
          size="sm"
          variant={compact ? "default" : "secondary"}
          aria-pressed={compact}
          onClick={() => setCompact((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Compact
        </Button>
      </div>
      <div className="flex h-56 overflow-hidden rounded-lg border border-border/35">
        <LayoutFrame fillHeight>
          <LayoutHeader title="Run log" meta="6 events" size="sm" />
          <LayoutBody scroll={scroll} density={compact ? "compact" : "comfortable"}>
            {ROWS.map((row) => (
              <div
                key={row.id}
                className="flex items-center gap-2.5 rounded-lg border border-border/35 bg-background px-3 py-2"
              >
                {row.done ? (
                  <CheckCircle
                    size={16}
                    weight="light"
                    className="shrink-0 text-rx-emerald"
                    aria-hidden
                  />
                ) : (
                  <CircleNotch
                    size={16}
                    weight="light"
                    className="shrink-0 text-muted-foreground"
                    aria-hidden
                  />
                )}
                <span className="min-w-0 flex-1 truncate text-sm font-normal">{row.label}</span>
                <span className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  {row.id}
                </span>
              </div>
            ))}
          </LayoutBody>
        </LayoutFrame>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {scroll ? "Scroll on" : "Scroll off"} | {compact ? "Compact" : "Comfortable"}
      </p>
    </div>
  )
}
