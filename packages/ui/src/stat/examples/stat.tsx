import { Stat } from "@kumi/ui/stat"
import { useDemoValues } from "@kumi/ui/playground"

type StatValues = { trend: "up" | "down" | "flat"; live: boolean }

export default function StatDemo() {
  const v = useDemoValues<StatValues>("stat")

  return (
    <Stat
      label="Uptime"
      value="99.2%"
      delta={v.trend === "down" ? "-0.2%" : "+0.4%"}
      trend={v.trend}
      live={v.live}
    />
  )
}
