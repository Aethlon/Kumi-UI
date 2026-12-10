import { ThresholdPanel } from "@kumi/ui/threshold-panel"

export function ThresholdPanelExample() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <ThresholdPanel />
      <ThresholdPanel
        title="Database limits"
        items={[
          { id: "conns", label: "open connections", value: 412, threshold: 600 },
          { id: "locks", label: "lock waits / min", value: 17, threshold: 5 },
        ]}
      />
    </div>
  )
}

export default ThresholdPanelExample
