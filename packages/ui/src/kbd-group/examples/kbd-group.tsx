import { useState } from "react"

import { KbdGroup } from "@kumi/ui/kbd-group"

export default function KbdGroupDemo() {
  const [separators, setSeparators] = useState(true)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <KbdGroup
        title="Keyboard shortcuts"
        meta="3 shortcuts"
        separator={separators ? "+" : null}
        items={[
          { label: "Open command palette", keys: ["\u2318", "K"] },
          { label: "Search everything", keys: ["Ctrl", "/"] },
          { label: "Save draft", keys: ["Ctrl", "S"] },
        ]}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-pressed={separators}
          onClick={() => setSeparators((value) => !value)}
          className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          Show separators
        </button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {separators ? "Separators on" : "Separators off"}
        </span>
      </div>
    </div>
  )
}
