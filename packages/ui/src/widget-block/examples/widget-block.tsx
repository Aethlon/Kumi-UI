import * as React from "react"
import { Gauge } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { WidgetBlock, type WidgetBlockStatus } from "@kumi/ui/widget-block"

type WidgetSize = "compact" | "default" | "wide"

const sizes: WidgetSize[] = ["compact", "default", "wide"]
const bars = [38, 52, 44, 66, 58, 74, 62, 84, 70, 92]

export function WidgetBlockExample() {
  const [size, setSize] = React.useState<WidgetSize>("default")
  const [status, setStatus] = React.useState<WidgetBlockStatus>("live")
  const [footerState, setFooterState] = React.useState("LIVE · UPDATED 08:42")
  const [refreshes, setRefreshes] = React.useState(0)

  const actions = [
    {
      id: "pause",
      label: "Pause updates",
      shortcut: "⌘P",
      onSelect: () => {
        setStatus("warn")
        setFooterState("PAUSED · LAST 08:43")
      },
    },
    {
      id: "resume",
      label: "Resume live stream",
      shortcut: "⌘R",
      onSelect: () => {
        setStatus("live")
        setFooterState("LIVE · UPDATED 08:44")
      },
    },
    {
      id: "refresh",
      label: "Refresh now",
      onSelect: () => {
        setRefreshes((count) => count + 1)
        setFooterState((current) =>
          current.startsWith("PAUSED") ? current : "LIVE · REFRESHED 08:44",
        )
      },
    },
    {
      id: "remove",
      label: "Remove from dashboard",
      destructive: true,
      onSelect: () => {
        setStatus("idle")
        setFooterState("REMOVED FROM LAYOUT · UNDO IN SETTINGS")
      },
    },
  ]

  return (
    <div className="flex w-full max-w-md flex-col gap-3 p-2">
      <div
        role="group"
        aria-label="Widget density"
        className="flex flex-wrap items-center gap-1.5"
      >
        {sizes.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={size === value ? "default" : "outline"}
            aria-pressed={size === value}
            onClick={() => setSize(value)}
          >
            {value}
          </Button>
        ))}
        <span className="ml-1 font-dotmatrix text-xs text-muted-foreground">
          {refreshes} REFRESHED
        </span>
      </div>

      <WidgetBlock
        size={size}
        title="Signups"
        subtitle="Last 24 hours"
        icon={<Gauge size={16} weight="light" aria-hidden="true" />}
        status={status}
        statusLabel={status === "live" ? "Live" : status === "warn" ? "Paused" : "Idle"}
        meta={footerState}
        actions={actions}
      >
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-2xl font-normal text-foreground">
              12,480
            </p>
            <p className="mt-0.5 font-dotmatrix text-xs text-muted-foreground">
              +8.2% VS YESTERDAY
            </p>
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-end gap-1">
            {bars.map((height, index) => (
              <span
                key={index}
                className="w-1.5 rounded-sm bg-brand/70"
                style={{ height: `${height / 3}px` }}
              />
            ))}
          </div>
        </div>
      </WidgetBlock>

      <WidgetBlock
        size="compact"
        title="Weekly active"
        subtitle="No menu, no footer"
        status="idle"
        statusLabel="Idle"
      >
        <p className="text-sm font-normal text-muted-foreground">
          No data in this range yet.
        </p>
      </WidgetBlock>
    </div>
  )
}

export default WidgetBlockExample
