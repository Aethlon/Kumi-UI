import { BreakdownChart } from "@kumi/ui/breakdown-chart"

export default function BreakdownChartDemo() {
  return (
    <BreakdownChart
      unit="K TOK"
      data={[
        {
          label: "Today",
          segments: [
            { name: "Input context", value: 420 },
            { name: "Tool payloads", value: 210 },
            { name: "Reasoning", value: 145 },
            { name: "Output text", value: 95 },
          ],
        },
        {
          label: "7D",
          segments: [
            { name: "Input context", value: 2810 },
            { name: "Tool payloads", value: 1640 },
            { name: "Reasoning", value: 980 },
            { name: "Output text", value: 640 },
          ],
        },
      ]}
    />
  )
}
