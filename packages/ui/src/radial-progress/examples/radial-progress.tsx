import { RadialProgress } from "@kumi/ui/radial-progress"
import { useDemoValues } from "@kumi/ui/playground"

type RadialProgressValues = { value: number; accent: boolean }

export default function RadialProgressDemo() {
  const v = useDemoValues<RadialProgressValues>("radial-progress")

  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <RadialProgress value={v.value} label="UPTIME" accent={v.accent} />
    </div>
  )
}
