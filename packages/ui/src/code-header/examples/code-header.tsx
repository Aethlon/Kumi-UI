import * as React from "react"

import { CodeHeader } from "@kumi/ui/code-header"
import { Button } from "@kumi/ui/button"

const FILES = [
  { filename: "theme.ts", path: "src/theme/", language: "TypeScript", code: 'export const font = "inter"' },
  { filename: "motion.ts", path: "src/motion/", language: "TypeScript", code: "export const easeSnappy = [0.25, 1, 0.5, 1]" },
] as const

export default function CodeHeaderDemo() {
  const [index, setIndex] = React.useState(0)
  const file = FILES[index % FILES.length]

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border/35 bg-card shadow-[var(--shadow-card)]">
      <CodeHeader
        filename={file.filename}
        path={file.path}
        language={file.language}
        code={file.code}
        actions={
          <Button size="sm" variant="ghost" onClick={() => setIndex((i) => i + 1)}>
            Next file
          </Button>
        }
      />
      <pre className="overflow-x-auto px-4 py-3 font-dotmatrix text-xs leading-relaxed text-foreground">{file.code}</pre>
    </div>
  )
}
