import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ButtonRow } from "@kumi/ui/button-row"

type Align = "start" | "center" | "end" | "between"

export default function ButtonRowExample() {
  const [align, setAlign] = React.useState<Align>("end")
  const [bordered, setBordered] = React.useState(false)
  const [saved, setSaved] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Row alignment">
        {(["start", "center", "end", "between"] as const).map((value) => (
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
          variant={bordered ? "default" : "secondary"}
          aria-pressed={bordered}
          onClick={() => setBordered((value) => !value)}
          className="min-h-9 flex-1 sm:min-h-7 sm:flex-none"
        >
          Rule {bordered ? "on" : "off"}
        </Button>
      </div>
      <ButtonRow align={align} variant={bordered ? "bordered" : "default"}>
        <Button type="button" variant="ghost" className="min-h-9 sm:min-h-8">
          Cancel
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setSaved((value) => value + 1)}
          className="min-h-9 sm:min-h-8"
        >
          Save draft
        </Button>
        <Button
          type="button"
          onClick={() => setSaved((value) => value + 1)}
          className="min-h-9 sm:min-h-8"
        >
          Publish
        </Button>
      </ButtonRow>
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Align {align} - saved {saved}x
      </p>
    </div>
  )
}
