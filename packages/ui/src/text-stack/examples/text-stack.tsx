import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { Button } from "@kumi/ui/button"
import { TextStack } from "@kumi/ui/text-stack"

type Align = "start" | "center" | "end"

export default function TextStackExample() {
  const [align, setAlign] = React.useState<Align>("start")
  const [showMeta, setShowMeta] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Text alignment">
        {(["start", "center", "end"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={align === value ? "default" : "secondary"}
            aria-pressed={align === value}
            onClick={() => setAlign(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
        <Button
          type="button"
          size="sm"
          variant={showMeta ? "default" : "secondary"}
          aria-pressed={showMeta}
          onClick={() => setShowMeta((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Meta {showMeta ? "on" : "off"}
        </Button>
      </div>
      <div className="rounded-lg border border-border/35 bg-card px-3 py-2.5">
        <TextStack
          align={align}
          title="Nightly eval - run A013F"
          subtitle="Passing with three flaky traces flagged for review"
          meta={showMeta ? "08:42 - 98% - #A013F" : undefined}
          trailing={<Badge variant="secondary">98%</Badge>}
        />
      </div>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Align {align} - meta {showMeta ? "on" : "off"}
      </p>
    </div>
  )
}
