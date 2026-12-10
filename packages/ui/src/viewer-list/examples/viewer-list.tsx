import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ViewerList, type Viewer } from "@kumi/ui/viewer-list"

const VIEWERS: Viewer[] = [
  { name: "Miko Tanaka", tone: "sky", viewedAt: "NOW" },
  { name: "Keropunk", tone: "emerald", viewedAt: "2M AGO" },
  { name: "Yuki Oni", tone: "rose", viewedAt: "9M AGO" },
  { name: "Ada Lovelace", tone: "amber", viewedAt: "1H AGO" },
]

export default function ViewerListExample() {
  const [max, setMax] = React.useState(2)

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Viewer list options">
        {[2, 4].map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={max === value ? "default" : "secondary"}
            aria-pressed={max === value}
            className="min-h-9 sm:min-h-7"
            onClick={() => setMax(value)}
          >
            Show {value}
          </Button>
        ))}
      </div>
      <ViewerList viewers={VIEWERS} total={12} max={max} />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        12 views total
      </p>
    </div>
  )
}
