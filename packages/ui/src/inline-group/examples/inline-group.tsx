import * as React from "react"

import { Button } from "@kumi/ui/button"
import { InlineGroup, type InlineGroupSeparator } from "@kumi/ui/inline-group"

const SEPARATORS: InlineGroupSeparator[] = ["dot", "slash", "dash", "pipe", "none"]

export default function InlineGroupExample() {
  const [separator, setSeparator] = React.useState<InlineGroupSeparator>("dot")
  const [align, setAlign] = React.useState<"start" | "center" | "end">("start")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Separator">
        {SEPARATORS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={separator === value ? "default" : "secondary"}
            aria-pressed={separator === value}
            onClick={() => setSeparator(value)}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Alignment">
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
      </div>
      <InlineGroup separator={separator} align={align} label="Run facts">
        <span className="text-sm font-normal">Run A013F</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">08:42</span>
        <span className="text-sm font-normal text-muted-foreground">3 checks</span>
        <span className="font-dotmatrix text-xs text-rx-emerald">PASS</span>
      </InlineGroup>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Separator {separator} - align {align}
      </p>
    </div>
  )
}
