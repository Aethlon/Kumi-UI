import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameHeader } from "@kumi/ui/frame-header"
import { Eye, EyeSlash } from "@phosphor-icons/react"

export default function FrameHeaderExample() {
  const [showMeta, setShowMeta] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card text-card-foreground shadow-[var(--shadow-card)]">
        <FrameHeader
          title="Run · nightly-eval"
          description="Instrument strip inside a bordered frame"
          meta={showMeta ? "#A013F · 08:42" : undefined}
          actions={
            <Button
              type="button"
              size="sm"
              variant="secondary"
              aria-pressed={showMeta}
              aria-label={showMeta ? "Hide frame meta" : "Show frame meta"}
              onClick={() => setShowMeta((value) => !value)}
              className="min-h-9 sm:min-h-7"
            >
              {showMeta ? (
                <Eye data-icon="inline-start" weight="light" />
              ) : (
                <EyeSlash data-icon="inline-start" weight="light" />
              )}
              Meta
            </Button>
          }
        />
        <p className="px-4 py-3 text-sm font-normal text-muted-foreground">
          Body content sits below the strip; the hairline separates the two.
        </p>
      </div>
      <div className="overflow-hidden rounded-lg border border-border/35 bg-background">
        <FrameHeader variant="quiet" size="sm" title="Quiet strip">
          <span className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
            No rule · no fill
          </span>
        </FrameHeader>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Meta {showMeta ? "visible" : "hidden"}
      </p>
    </div>
  )
}
