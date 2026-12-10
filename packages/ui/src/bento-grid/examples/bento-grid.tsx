import { useState } from "react"

import { BentoGrid, BentoGridItem } from "@kumi/ui/bento-grid"
import { Button } from "@kumi/ui/button"

const tileData: Record<string, { title: string; meta: string; span: "1" | "2"; surface: "default" | "muted" | "accent" }> = {
  runs: { title: "Active runs", meta: "12 RUNNING", span: "2", surface: "default" },
  done: { title: "Completed", meta: "384 TODAY", span: "1", surface: "muted" },
  spend: { title: "Token spend", meta: "1.2M / MONTH", span: "1", surface: "accent" },
  health: { title: "Fleet health", meta: "99.98% UPTIME", span: "2", surface: "default" },
  queue: { title: "Queued", meta: "7 WAITING", span: "1", surface: "muted" },
  alerts: { title: "Needs you", meta: "3 OPEN", span: "1", surface: "default" },
}

export default function BentoGridExample() {
  const [order, setOrder] = useState(Object.keys(tileData))
  const [gap, setGap] = useState<"md" | "lg">("md")
  const [showAlerts, setShowAlerts] = useState(true)

  const rotate = () => setOrder(([first, ...rest]) => [...rest, first!])

  return (
    <div className="grid w-full gap-3 p-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={rotate}>Rotate tiles</Button>
        <Button size="sm" variant="outline" aria-pressed={gap === "lg"} onClick={() => setGap(gap === "md" ? "lg" : "md")}>
          Gap: {gap}
        </Button>
        <Button size="sm" variant="ghost" aria-pressed={showAlerts} onClick={() => setShowAlerts((value) => !value)}>
          Alerts tile: {showAlerts ? "on" : "off"}
        </Button>
      </div>
      <BentoGrid columns="4" gap={gap}>
        {order.map((key) => {
          if (key === "alerts" && !showAlerts) return null
          const tile = tileData[key]!
          return (
            <BentoGridItem key={key} colSpan={tile.span} surface={tile.surface}>
              <p className="text-sm font-normal">{tile.title}</p>
              <p className="mt-1 font-dotmatrix text-xs opacity-70">{tile.meta}</p>
            </BentoGridItem>
          )
        })}
      </BentoGrid>
      <p className="font-dotmatrix text-xs text-muted-foreground">ORDER: {order.join(" / ").toUpperCase()}</p>
    </div>
  )
}
