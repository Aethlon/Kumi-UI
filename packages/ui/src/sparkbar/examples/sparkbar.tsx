import { Sparkbar } from "@kumi/ui/sparkbar"

const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export default function SparkbarDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-xs font-normal text-muted-foreground">
        Builds per day — hover or tab to a bar.
      </p>
      <Sparkbar
        data={[12, 19, 9, 24, 18, 27, 21]}
        labels={labels}
        tone="sky"
        aria-label="Builds per day this week"
      />
    </div>
  )
}
