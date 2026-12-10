import * as React from "react"

import { UnifiedDiff } from "@kumi/ui/unified-diff"
import { Button } from "@kumi/ui/button"

const FILES = {
  "src/theme.ts": [
    "@@ -1,3 +1,4 @@",
    ' import { theme } from "@kumi/tokens"',
    '-export const font = "instrument-sans"',
    '+export const font = "inter"',
    '+export const telemetry = "openmono"',
    " export const radius = 8",
  ].join("\n"),
  "src/motion.ts": [
    "@@ -10,3 +10,4 @@",
    " export const easeSnappy = {",
    "-  duration: 0.12,",
    "+  duration: 0.25,",
    "   ease: [0.25, 1, 0.5, 1],",
    "+  note: 'eased tween only',",
    " }",
  ].join("\n"),
} as const

type FileName = keyof typeof FILES

export default function UnifiedDiffDemo() {
  const [file, setFile] = React.useState<FileName>("src/theme.ts")
  const [wrap, setWrap] = React.useState(false)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(FILES) as FileName[]).map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name === file ? "default" : "secondary"}
            aria-pressed={name === file}
            onClick={() => setFile(name)}
            className="font-dotmatrix text-xs"
          >
            {name}
          </Button>
        ))}
        <Button size="sm" variant="ghost" aria-pressed={wrap} onClick={() => setWrap((v) => !v)}>
          Wrap lines
        </Button>
      </div>
      <UnifiedDiff filename={file} code={FILES[file]} wrap={wrap} />
    </div>
  )
}
