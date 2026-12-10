import { useState } from "react"

import { VisuallyHidden } from "@kumi/ui/visually-hidden"
import { Button } from "@kumi/ui/button"

export default function VisuallyHiddenExample() {
  const [count, setCount] = useState(0)
  const [focusable, setFocusable] = useState(false)

  return (
    <div className="grid w-full max-w-xl gap-4 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => setCount((value) => value + 1)}>
          Refresh data
        </Button>
        <Button
          variant="outline"
          size="sm"
          aria-pressed={focusable}
          onClick={() => setFocusable((value) => !value)}
        >
          Focusable: {focusable ? "on" : "off"}
        </Button>
      </div>
      <p className="text-sm font-normal text-foreground">
        Dataset refreshed <VisuallyHidden>, attempt number {count},</VisuallyHidden> just now.
      </p>
      <div className="rounded-lg border border-border/35 bg-muted/50 p-3">
        <p className="text-sm font-normal text-muted-foreground">
          Tab to the hidden link below{focusable ? " - it becomes visible on focus" : ""}.
        </p>
        <a href="#visually-hidden-demo" className="text-sm font-normal text-brand underline-offset-4 hover:underline">
          <VisuallyHidden variant={focusable ? "focusable" : "default"} tabIndex={focusable ? 0 : undefined}>
            Reveal previous dashboard section
          </VisuallyHidden>
          Visible link text
        </a>
      </div>
      <p id="visually-hidden-demo" className="font-dotmatrix text-xs text-muted-foreground">
        SCREEN-READER TEXT UPDATES WITH REFRESH COUNT: {count}
      </p>
    </div>
  )
}
