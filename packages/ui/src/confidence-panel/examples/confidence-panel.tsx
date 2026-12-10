import { useState } from "react"

import { ConfidencePanel } from "@kumi/ui/confidence-panel"

import { Button } from "../../button/button"

export function ConfidencePanelExample() {
  const [calibrated, setCalibrated] = useState(false)
  return (
    <div className="grid w-full max-w-md gap-3">
      <ConfidencePanel
        title="Intent distribution"
        items={
          calibrated
            ? [
                { label: "Purchase", value: 72, count: 412 },
                { label: "Support", value: 18, count: 103 },
                { label: "Churn risk", value: 10, count: 57 },
              ]
            : [
                { label: "Purchase", value: 46, count: 263 },
                { label: "Support", value: 34, count: 194 },
                { label: "Churn risk", value: 20, count: 114 },
              ]
        }
      />
      <div className="flex justify-end">
        <Button type="button" size="sm" variant="outline" aria-pressed={calibrated} onClick={() => setCalibrated((v) => !v)}>
          {calibrated ? "Reset calibration" : "Calibrate model"}
        </Button>
      </div>
    </div>
  )
}

export default ConfidencePanelExample
