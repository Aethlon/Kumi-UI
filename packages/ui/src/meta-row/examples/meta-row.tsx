import * as React from "react"

import { Button } from "@kumi/ui/button"
import { MetaRow, type MetaRowSeparator } from "@kumi/ui/meta-row"

const SEPARATORS: MetaRowSeparator[] = ["dot", "slash", "none"]

export default function MetaRowExample() {
  const [separator, setSeparator] = React.useState<MetaRowSeparator>("dot")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Meta separator">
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
      <MetaRow
        separator={separator}
        items={[
          { label: "Run", value: "#A013F" },
          { label: "Started", value: "08:42" },
          { label: "Checks", value: "12/12", tone: "emerald" },
          { label: "Latency", value: "184ms", tone: "brand" },
          { label: "Retries", value: "0", tone: "neutral" },
        ]}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Separator {separator}
      </p>
    </div>
  )
}
