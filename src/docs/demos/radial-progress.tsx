import { RadialProgress } from "@/components/ui/radial-progress"

export default function RadialProgressDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <RadialProgress value={72} label="UPTIME" />
      <RadialProgress value={38} label="THROTTLE" accent />
    </div>
  )
}
