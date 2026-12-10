import { useState } from "react"

import { KbdRow } from "@kumi/ui/kbd-row"

const SHORTCUTS = [
  { id: "palette", name: "Open command palette", keys: ["\u2318", "K"] },
  { id: "search", name: "Search everything", keys: ["Ctrl", "/"] },
  { id: "save", name: "Save draft", keys: ["Ctrl", "S"] },
  { id: "all", name: "Select all", keys: ["Ctrl", "A"] },
] as const

type Shortcut = (typeof SHORTCUTS)[number]

export default function KbdRowDemo() {
  const [shortcut, setShortcut] = useState<Shortcut>(SHORTCUTS[0])

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <KbdRow keys={[...shortcut.keys]} label={shortcut.name} labelPosition="end" />
      <div className="flex flex-wrap items-center gap-2">
        {SHORTCUTS.map((value) => (
          <button
            key={value.id}
            type="button"
            aria-pressed={shortcut.id === value.id}
            onClick={() => setShortcut(value)}
            className="inline-flex h-7 items-center rounded-lg border border-border/35 bg-muted/50 px-2.5 text-xs font-normal text-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {value.name}
          </button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {"Shortcut " + shortcut.id}
        </span>
      </div>
    </div>
  )
}
