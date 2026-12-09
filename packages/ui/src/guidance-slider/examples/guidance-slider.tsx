import * as React from "react"

import { GuidanceSlider } from "@kumi/ui/guidance-slider"
import { Button } from "@kumi/ui/button"
import { Badge } from "@kumi/ui/badge"

function GuidanceSliderExample() {
  const [guidance, setGuidance] = React.useState(7.5)

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <GuidanceSlider value={guidance} onValueChange={setGuidance} />
      <div className="flex flex-wrap items-center gap-2">
        {[3, 7.5, 12, 20].map((preset) => (
          <Button key={preset} type="button" size="xs" variant={guidance === preset ? "default" : "secondary"} onClick={() => setGuidance(preset)}>
            {preset.toFixed(1)}
          </Button>
        ))}
        <Badge variant="outline" className="font-dotmatrix tabular-nums">CFG {guidance.toFixed(1)}</Badge>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        PROMPT ADHERENCE {Math.round((guidance / 30) * 100)}%
      </p>
    </div>
  )
}

export { GuidanceSliderExample }
export default GuidanceSliderExample
