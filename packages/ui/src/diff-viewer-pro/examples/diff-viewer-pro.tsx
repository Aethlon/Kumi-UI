import * as React from "react"

import { DiffViewerPro } from "@kumi/ui/diff-viewer-pro"
import { Button } from "@kumi/ui/button"

const FILES = {
  "src/theme.ts": [
    "@@ -1,4 +1,4 @@",
    ' import { theme } from "@kumi/tokens"',
    '-export const font = "instrument-sans"',
    '+export const font = "inter"',
    '+export const telemetry = "openmono"',
    " export const radius = 8",
  ].join("\n"),
  "src/motion.ts": [
    "@@ -10,3 +10,4 @@",
    " export const easeSnappy = {",
    '-  duration: 0.12,',
    '+  duration: 0.25,',
    "   ease: [0.25, 1, 0.5, 1],",
    "+  note: 'eased tween only',",
    " }",
  ].join("\n"),
} as const

type FileName = keyof typeof FILES

export default function DiffViewerProDemo() {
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
            onClick={() => setFile(name)}
            aria-pressed={name === file}
            className="font-dotmatrix text-xs"
          >
            {name}
          </Button>
        ))}
        <Button size="sm" variant="ghost" onClick={() => setWrap((v) => !v)} aria-pressed={wrap}>
          Wrap lines
        </Button>
      </div>
      <DiffViewerPro filename={file} code={FILES[file]} wrap={wrap} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {file} · wrap {wrap ? "on" : "off"}
      </p>
    </div>
  )
}
