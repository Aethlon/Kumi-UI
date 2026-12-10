import { useState } from "react"

import { Measure } from "@kumi/ui/measure"

type Size = "sm" | "default" | "wide" | "full"

const LABELS: Record<Size, string> = {
  sm: "34REM · 54CH",
  default: "42REM · 66CH",
  wide: "52REM · 82CH",
  full: "FULL WIDTH",
}

const SIZES: Size[] = ["sm", "default", "wide", "full"]

export default function MeasureDemo() {
  const [size, setSize] = useState<Size>("default")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Measure size={size}>
        <p className="text-sm font-normal text-muted-foreground">
          Measure keeps long-form text at a readable line length. The default 42rem column lands
          near 66 characters — the range where return sweeps stay easy and paragraphs feel calm
          instead of breathless.
        </p>
      </Measure>
      <div className="flex flex-wrap items-center gap-2">
        {SIZES.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={size === value}
            onClick={() => setSize(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {LABELS[size]}
        </span>
      </div>
    </div>
  )
}
