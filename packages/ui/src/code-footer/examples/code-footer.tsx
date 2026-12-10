import * as React from "react"

import { CodeFooter } from "@kumi/ui/code-footer"
import { Button } from "@kumi/ui/button"

const CODE = [
  'import { theme } from "@kumi/tokens"',
  "",
  "export const font = \"inter\"",
  "export const radius = 8",
].join("\n")

export default function CodeFooterDemo() {
  const [line, setLine] = React.useState(1)

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
      <pre className="overflow-x-auto px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground">{CODE}</pre>
      <div className="flex items-center gap-2 px-3 pb-2">
        <Button size="sm" variant="secondary" disabled={line <= 1} onClick={() => setLine((n) => n - 1)}>
          Prev line
        </Button>
        <Button size="sm" variant="secondary" disabled={line >= 4} onClick={() => setLine((n) => n + 1)}>
          Next line
        </Button>
      </div>
      <CodeFooter code={CODE} cursorLine={line} cursorColumn={1} language="TypeScript" encoding="UTF-8" branch="main" />
    </div>
  )
}
