import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const config = {
  runs: { label: "Runs", color: "var(--chart-1)" },
} satisfies ChartConfig

const data = [
  { day: "MON", runs: 240 },
  { day: "TUE", runs: 190 },
  { day: "WED", runs: 320 },
  { day: "THU", runs: 280 },
  { day: "FRI", runs: 360 },
]

export default function ChartDemo() {
  return (
    <ChartContainer config={config} className="h-64 w-full">
      <BarChart data={data} accessibilityLayer>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="runs" radius={4} fill="var(--color-runs)">
          {data.map((entry, index) => (
            <Cell
              key={entry.day}
              fill={index === 4 ? "var(--chart-2)" : "var(--color-runs)"}
            />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
