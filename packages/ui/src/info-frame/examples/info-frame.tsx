import { useState } from "react"

import { InfoFrame } from "@kumi/ui/info-frame"

type Variant = "default" | "quiet"

export default function InfoFrameDemo() {
  const [variant, setVariant] = useState<Variant>("default")
  const [count, setCount] = useState(0)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <InfoFrame
        variant={variant}
        onAction={() => setCount((value) => value + 1)}
        actionLabel="Got it"
      >
        Keyboard shortcuts now follow your layout. Press the shortcut key to open the palette from anywhere.
      </InfoFrame>
      <div className="flex flex-wrap items-center gap-2">
        {(["default", "quiet"] as Variant[]).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={variant === value}
            onClick={() => setVariant(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 font-dotmatrix text-xs text-foreground uppercase transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Frame " + variant + " / Reads " + String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
