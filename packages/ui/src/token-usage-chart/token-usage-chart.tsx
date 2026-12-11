import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import type { ChartConfig } from "../chart/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../chart/chart"
import { cn } from "@kumi/utils"

interface TokenUsagePoint {
  label: string
  tokens: number
}

const config = {
  tokens: { label: "Tokens", color: "var(--chart-1)" },
} satisfies ChartConfig

function TokenUsageChart({
  data,
  title = "Token usage",
  className,
}: {
  data: TokenUsagePoint[]
  title?: string
  className?: string
}) {
  const total = data.reduce((sum, point) => sum + point.tokens, 0)

  /* Charts animate once on mount (§4): a short eased grow, off entirely
     under prefers-reduced-motion (final values render immediately). */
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

  return (
    <div
      data-slot="token-usage-chart"
      className={cn("flex w-full max-w-md flex-col gap-2 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p
          key={total}
          className="font-dotmatrix text-xs text-muted-foreground motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          {(total / 1000).toFixed(1)}K TOTAL
        </p>
      </div>
      {data.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No token usage yet.</p>
      ) : (
        <ChartContainer config={config} className="h-44 w-full">
          <BarChart data={data} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar
              dataKey="tokens"
              radius={4}
              fill="var(--color-tokens)"
              isAnimationActive={!reduceMotion}
              animationDuration={300}
              animationEasing="ease-out"
              animationBegin={0}
            />
          </BarChart>
        </ChartContainer>
      )}
    </div>
  )
}

export { TokenUsageChart }
export type { TokenUsagePoint }
