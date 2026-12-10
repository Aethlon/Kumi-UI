import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FrameBody } from "@kumi/ui/frame-body"
import { FrameHeader } from "@kumi/ui/frame-header"
import { FrameSection } from "@kumi/ui/frame-section"
import { CaretDown, CaretUp } from "@phosphor-icons/react"

export default function FrameSectionExample() {
  const [open, setOpen] = React.useState(true)
  const [divided, setDivided] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Section options">
        <Button
          type="button"
          size="sm"
          variant={divided ? "default" : "secondary"}
          aria-pressed={divided}
          onClick={() => setDivided((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Divided
        </Button>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
        <FrameHeader title="Workspace" meta="2 sections" />
        <FrameBody density="flush">
          <FrameSection
            title="Runs"
            description="Recent executions"
            meta="12 today"
            variant={divided ? "divided" : "default"}
            actions={
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-expanded={open}
                aria-label={open ? "Collapse runs section" : "Expand runs section"}
                onClick={() => setOpen((value) => !value)}
                className="min-h-9 sm:min-h-7"
              >
                {open ? (
                  <CaretUp data-icon="inline-end" weight="light" />
                ) : (
                  <CaretDown data-icon="inline-end" weight="light" />
                )}
                {open ? "Collapse" : "Expand"}
              </Button>
            }
          >
            {open ? (
              <p className="text-sm font-normal text-muted-foreground">
                Nightly eval and retrieval probe rows live here.
              </p>
            ) : (
              <p className="font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                Section collapsed
              </p>
            )}
          </FrameSection>
          <FrameSection
            title="Usage"
            description="Tokens this week"
            meta="48.2k"
            variant={divided ? "divided" : "default"}
          >
            <p className="text-sm font-normal text-muted-foreground">
              Second divided slice — sections stack inside one frame body.
            </p>
          </FrameSection>
        </FrameBody>
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Runs {open ? "expanded" : "collapsed"} · {divided ? "Divided" : "Plain"}
      </p>
    </div>
  )
}
