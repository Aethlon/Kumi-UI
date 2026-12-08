import { SunburstChart } from "@/components/ui/sunburst-chart"

export default function SunburstChartDemo() {
  return (
    <SunburstChart
      title="Requests by surface, last 7 days"
      data={[
        {
          label: "Chat",
          value: 4200,
          children: [
            { label: "Composer sends", value: 2100 },
            { label: "Threads", value: 1400 },
            { label: "Search", value: 700 },
          ],
        },
        {
          label: "Agents",
          value: 2600,
          children: [
            { label: "Runs", value: 1500 },
            { label: "Tool calls", value: 700 },
            { label: "Reviews", value: 400 },
          ],
        },
        {
          label: "Files",
          value: 1800,
          children: [
            { label: "Uploads", value: 1100 },
            { label: "Previews", value: 700 },
          ],
        },
        {
          label: "Memory",
          value: 1200,
          children: [
            { label: "Reads", value: 800 },
            { label: "Writes", value: 400 },
          ],
        },
      ]}
    />
  )
}
