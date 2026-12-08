import * as React from "react"

import { AspectRatio, type AspectRatioPreset } from "@/components/ui/aspect-ratio"
import { SegmentedControl } from "@/components/ui/segmented-control"

const PRESETS: { value: AspectRatioPreset; label: string }[] = [
  { value: "16/9", label: "16:9" },
  { value: "19/9", label: "19:9" },
  { value: "21/9", label: "21:9" },
  { value: "4/3", label: "4:3" },
  { value: "1/1", label: "1:1" },
]

export default function AspectRatioDemo() {
  const [preset, setPreset] = React.useState<AspectRatioPreset>("16/9")
  const active = PRESETS.find((option) => option.value === preset) ?? PRESETS[0]
  const [numerator, denominator] = active.value.split("/")

  return (
    <div className="mx-auto grid w-full max-w-sm justify-items-center gap-4">
      <SegmentedControl
        size="sm"
        options={PRESETS}
        value={preset}
        onValueChange={(value) => {
          if (PRESETS.some((option) => option.value === value)) {
            setPreset(value as AspectRatioPreset)
          }
        }}
      />
      <AspectRatio
        preset={preset}
        className="flex w-full items-center justify-center rounded-xl bg-muted"
      >
        <span className="font-dotmatrix text-xs text-muted-foreground">
          {numerator} / {denominator}
        </span>
      </AspectRatio>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        RATIO / {active.label} · {(Number(numerator) / Number(denominator)).toFixed(2)} : 1
      </p>
    </div>
  )
}
