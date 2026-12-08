import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
} from "recharts"

import { Artifact } from "@/components/ui/artifact"
import type { ChartConfig } from "@/components/ui/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface ChartArtifactPoint {
  label: string
  value: number
}

const config = {
  value: { label: "Value", color: "var(--chart-1)" },
} satisfies ChartConfig

function formatValue(value: number) {
  return value.toLocaleString(undefined, { maximumFractionDigits: 1 })
}

function ChartArtifact({
  title,
  data,
  kind = "bar",
  version,
  className,
}: {
  title: string
  data: ChartArtifactPoint[]
  kind?: "bar" | "line"
  version?: string
  className?: string
}) {
  const last = data[data.length - 1]

  return (
    <Artifact
      title={title}
      version={version}
      className={className}
      footer={
        last
          ? `${data.length} POINTS · LAST ${formatValue(last.value)}`
          : undefined
      }
    >
      {data.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">
          No data to chart yet.
        </p>
      ) : (
        <ChartContainer config={config} className="h-48 w-full">
          {kind === "bar" ? (
            <BarChart data={data} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="value" radius={4} fill="var(--color-value)">
                {data.map((point, index) => (
                  <Cell
                    key={`${point.label}-${index}`}
                    fill={
                      index === data.length - 1
                        ? "var(--chart-2)"
                        : "var(--color-value)"
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <LineChart data={data} accessibilityLayer>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--color-value)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3 }}
              />
            </LineChart>
          )}
        </ChartContainer>
      )}
    </Artifact>
  )
}

export { ChartArtifact }
export type { ChartArtifactPoint }
