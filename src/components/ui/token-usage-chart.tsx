import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import type { ChartConfig } from "@/components/ui/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"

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

  return (
    <div
      data-slot="token-usage-chart"
      className={cn("flex w-full max-w-md flex-col gap-2 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {(total / 1000).toFixed(1)}K TOTAL
        </p>
      </div>
      <ChartContainer config={config} className="h-44 w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar dataKey="tokens" radius={4} fill="var(--color-tokens)" />
        </BarChart>
      </ChartContainer>
    </div>
  )
}

export { TokenUsageChart }
export type { TokenUsagePoint }
