import * as React from "react"

import { SplitDiff } from "@kumi/ui/split-diff"
import { Button } from "@kumi/ui/button"

const SAMPLES = [
  {
    filename: "src/theme.ts",
    oldCode: 'export const font = "instrument-sans"\nexport const radius = 8',
    newCode: 'export const font = "inter"\nexport const telemetry = "openmono"\nexport const radius = 8',
  },
  {
    filename: "src/motion.ts",
    oldCode: "export const easeSnappy = {\n  duration: 0.12,\n  ease: [0.25, 1, 0.5, 1],\n}",
    newCode: "export const easeSnappy = {\n  duration: 0.25,\n  ease: [0.25, 1, 0.5, 1],\n  note: 'eased tween only',\n}",
  },
] as const

export default function SplitDiffDemo() {
  const [index, setIndex] = React.useState(0)
  const sample = SAMPLES[index % SAMPLES.length]

  return (
    <div className="flex w-full max-w-3xl flex-col gap-3">
      <SplitDiff filename={sample.filename} oldCode={sample.oldCode} newCode={sample.newCode} />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setIndex((i) => i + 1)}>
          Next sample
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          {sample.filename}
        </span>
      </div>
    </div>
  )
}
