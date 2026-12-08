import { GanttChart } from "@/components/ui/gantt-chart"

export default function GanttChartDemo() {
  return (
    <GanttChart
      tasks={[
        { label: "Explore", start: 0, duration: 22, status: "complete" },
        { label: "Plan", start: 18, duration: 26, status: "complete" },
        { label: "Implement", start: 40, duration: 38, status: "running" },
        { label: "Validate", start: 76, duration: 20, status: "pending" },
      ]}
    />
  )
}
