import * as React from "react"

import { Button } from "@kumi/ui/button"
import { DrawerTop } from "@kumi/ui/drawer-top"

const ALERTS = [
  { id: "REL-0420", detail: "gap 12m" },
  { id: "REL-1187", detail: "throttle 92%" },
] as const

export default function DrawerTopExample() {
  const [acked, setAcked] = React.useState<string[]>([])

  return (
    <DrawerTop
      title="Active alerts"
      description="Two relays need attention in the last hour."
      meta={`ALERTS / ${ALERTS.length - acked.length} open`}
    >
      <ul className="grid gap-2">
        {ALERTS.map((alert) => {
          const isAcked = acked.includes(alert.id)
          return (
            <li
              key={alert.id}
              className="flex min-h-11 items-center justify-between gap-3 rounded-lg border border-border/35 px-3 font-dotmatrix text-xs text-muted-foreground uppercase"
            >
              <span>
                {alert.id} / {alert.detail}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-pressed={isAcked}
                onClick={() =>
                  setAcked((prev) =>
                    prev.includes(alert.id)
                      ? prev.filter((id) => id !== alert.id)
                      : [...prev, alert.id]
                  )
                }
              >
                {isAcked ? "Acked" : "Ack"}
              </Button>
            </li>
          )
        })}
      </ul>
    </DrawerTop>
  )
}
