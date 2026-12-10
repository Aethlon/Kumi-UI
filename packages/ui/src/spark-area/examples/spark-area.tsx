import { SparkArea } from "@kumi/ui/spark-area"

const labels = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]

export default function SparkAreaDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-xs font-normal text-muted-foreground">
        Requests per hour — hover or tab to a point.
      </p>
      <SparkArea
        data={[42, 58, 51, 74, 66, 83, 79, 95]}
        labels={labels}
        tone="emerald"
        aria-label="Requests per hour today"
      />
    </div>
  )
}
