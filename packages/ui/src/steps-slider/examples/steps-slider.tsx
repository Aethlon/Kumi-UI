import * as React from "react"

import { StepsSlider } from "@kumi/ui/steps-slider"
import { Button } from "@kumi/ui/button"
import { Progress } from "@kumi/ui/progress"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "md" | "sm"
  disabled: boolean
}

function StepsSliderExample() {
  const v = useDemoValues<Values>("steps-slider")
  const [steps, setSteps] = React.useState(20)

  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <StepsSlider
        value={steps}
        onValueChange={setSteps}
        size={v.size}
        disabled={v.disabled}
      />
      <Progress value={steps} aria-label="Steps as percentage of maximum" />
      <div className="flex flex-wrap items-center gap-2">
        {[10, 20, 30, 50].map((preset) => (
          <Button key={preset} type="button" size="xs" disabled={v.disabled} variant={steps === preset ? "default" : "secondary"} onClick={() => setSteps(preset)}>
            {preset}
          </Button>
        ))}
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {steps} STEPS · ~{(steps * 0.4).toFixed(1)}S ESTIMATE
        </span>
      </div>
    </div>
  )
}

export { StepsSliderExample }
export default StepsSliderExample
