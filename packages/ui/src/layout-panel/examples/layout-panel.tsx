import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LayoutBody } from "@kumi/ui/layout-body"
import { LayoutFrame } from "@kumi/ui/layout-frame"
import { LayoutPanel } from "@kumi/ui/layout-panel"
import { CheckCircle, Pulse } from "@phosphor-icons/react"

export default function LayoutPanelExample() {
  const [variant, setVariant] = React.useState<"default" | "quiet" | "muted">("default")
  const [runs, setRuns] = React.useState(12)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Panel variant">
        {(["default", "quiet", "muted"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <LayoutFrame>
        <LayoutBody density="comfortable">
          <div className="grid gap-3 sm:grid-cols-2">
            <LayoutPanel
              variant={variant}
              title="Runs today"
              meta={`${runs} total`}
              footerMeta="auto-refresh | 30s"
              footer={
                <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                  <Pulse size={14} weight="light" aria-hidden />
                  Live
                </span>
              }
              actions={
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  aria-label="Record run"
                  onClick={() => setRuns((value) => value + 1)}
                  className="min-h-9 sm:min-h-7"
                >
                  Record
                </Button>
              }
            >
              <p className="text-2xl font-normal tracking-tight">{runs}</p>
              <p className="text-sm font-normal text-muted-foreground">
                Page content panel in normal flow - a padded header row, not an instrument strip.
              </p>
            </LayoutPanel>
            <LayoutPanel
              variant={variant}
              title="Eval health"
              meta="pass | 98%"
              footerMeta="updated 08:42"
            >
              <p className="flex items-center gap-2 text-sm font-normal">
                <CheckCircle size={16} weight="light" className="text-rx-emerald" aria-hidden />
                Nightly eval passed
              </p>
              <p className="text-sm font-normal text-muted-foreground">
                Second panel in the page grid; stacks full-width at 390px.
              </p>
            </LayoutPanel>
          </div>
        </LayoutBody>
      </LayoutFrame>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} | {runs} runs
      </p>
    </div>
  )
}
