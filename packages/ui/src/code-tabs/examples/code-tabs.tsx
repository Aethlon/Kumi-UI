import * as React from "react"

import { CodeTabs } from "@kumi/ui/code-tabs"
import { Button } from "@kumi/ui/button"
import type { CodeTabFile } from "@kumi/ui/code-tabs"

const INITIAL: CodeTabFile[] = [
  { id: "theme", label: "theme.ts", language: "TypeScript", dirty: true },
  { id: "motion", label: "motion.ts", language: "TypeScript" },
  { id: "tokens", label: "tokens.css", language: "CSS" },
]

const SNIPPETS: Record<string, string> = {
  theme: 'export const radius = 8',
  motion: "export const easeSnappy = [0.25, 1, 0.5, 1]",
  tokens: ":root { --radius: 0.5rem; }",
}

export default function CodeTabsDemo() {
  const [files, setFiles] = React.useState(INITIAL)
  const [active, setActive] = React.useState("theme")

  function close(id: string) {
    setFiles((prev) => {
      const next = prev.filter((file) => file.id !== id)
      if (id === active && next[0]) setActive(next[0].id)
      return next
    })
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <CodeTabs files={files} value={active} onValueChange={setActive} onClose={close} />
      <div className="rounded-2xl border border-border/35 bg-card px-4 py-3">
        {files.length > 0 ? (
          <code className="font-dotmatrix text-xs leading-relaxed text-foreground">{SNIPPETS[active] ?? "…"}</code>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm font-normal text-muted-foreground">All files closed.</span>
            <Button size="sm" variant="secondary" onClick={() => { setFiles(INITIAL); setActive("theme") }}>
              Reopen files
            </Button>
          </div>
        )}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {files.length} open · active {active}
      </p>
    </div>
  )
}
