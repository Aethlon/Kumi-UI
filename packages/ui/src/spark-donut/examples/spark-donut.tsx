import { SparkDonut } from "@kumi/ui/spark-donut"

export default function SparkDonutDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-xs font-normal text-muted-foreground">
        Test outcomes — hover or tab an arc.
      </p>
      <SparkDonut
        segments={[
          { label: "Passed", value: 842, tone: "emerald" },
          { label: "Flaky", value: 37, tone: "amber" },
          { label: "Failed", value: 21, tone: "rose" },
        ]}
        showLegend
        aria-label="Test outcomes: 842 passed, 37 flaky, 21 failed"
      />
    </div>
  )
}
