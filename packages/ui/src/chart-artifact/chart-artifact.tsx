import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  XAxis,
} from "recharts"

import { Artifact } from "../artifact/artifact"
import type { ChartConfig } from "../chart/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../chart/chart"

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
  /* Charts animate once on mount (§4): one short eased draw (300ms total,
     never looping), and the final values render immediately under
     prefers-reduced-motion. Recharts is JS-driven, so gate it explicitly. */
  const [reduceMotion, setReduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  const chartAnimation = {
    isAnimationActive: !reduceMotion,
    animationDuration: 300,
    animationEasing: "ease-out" as const,
  }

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
        <div className="s02-reveal min-w-0" style={{ animationDuration: "250ms" }}>
          <ul className="sr-only">
            {data.map((point) => (
              <li key={point.label}>
                {point.label}: {formatValue(point.value)}
              </li>
            ))}
          </ul>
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
                <Bar dataKey="value" radius={4} fill="var(--color-value)" {...chartAnimation}>
                  {data.map((point, index) => (
                    <Cell
                      key={`${point.label}-${index}`}
                      fill={
                        index === data.length - 1
                          ? "var(--brand)"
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
                  {...chartAnimation}
                />
              </LineChart>
            )}
          </ChartContainer>
        </div>
      )}
    </Artifact>
  )
}

export { ChartArtifact }
export type { ChartArtifactPoint }
