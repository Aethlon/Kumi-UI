import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Tip } from "@kumi/ui/tip"

type TipVariant = "default" | "outline" | "quiet"

export default function TipExample() {
  const [variant, setVariant] = React.useState<TipVariant>("default")
  const [applied, setApplied] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Tip variant">
        {(["default", "outline", "quiet"] as const).map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={variant === value ? "default" : "secondary"}
            aria-pressed={variant === value}
            onClick={() => {
              setVariant(value)
              setApplied(false)
            }}
            className="min-h-9 flex-1 capitalize sm:min-h-7 sm:flex-none"
          >
            {value}
          </Button>
        ))}
      </div>
      <Tip
        key={variant}
        variant={variant}
        title="Shortcut"
        action={
          <Button
            type="button"
            size="sm"
            variant="ghost"
            aria-pressed={applied}
            onClick={() => setApplied((value) => !value)}
            className="min-h-9 sm:min-h-7"
          >
            {applied ? "Applied" : "Apply"}
          </Button>
        }
      >
        Press the command key twice to open the palette without leaving the
        current run.
      </Tip>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Variant {variant} - {applied ? "applied" : "not applied"}
      </p>
    </div>
  )
}
