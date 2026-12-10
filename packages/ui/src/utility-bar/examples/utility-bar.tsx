import * as React from "react"

import { UtilityBar, UtilityBarItem } from "@kumi/ui/utility-bar"

const REGIONS = ["EU-CENTRAL", "US-EAST", "AP-SOUTH"] as const

export function UtilityBarExample() {
  const [regionIndex, setRegionIndex] = React.useState(0)
  const [maintenance, setMaintenance] = React.useState(false)

  return (
    <UtilityBar
      start={
        <>
          <UtilityBarItem tone="foreground">ENV / PRODUCTION</UtilityBarItem>
          <button
            type="button"
            onClick={() => setRegionIndex((value) => (value + 1) % REGIONS.length)}
            className="inline-flex shrink-0 cursor-pointer items-center rounded-md font-dotmatrix text-xs font-normal whitespace-nowrap text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            aria-label={`Region ${REGIONS[regionIndex]}. Activate to cycle region.`}
          >
            REGION / {REGIONS[regionIndex]}
          </button>
          <UtilityBarItem tone={maintenance ? "default" : "brand"}>
            UPTIME / {maintenance ? "DEGRADED" : "99.98%"}
          </UtilityBarItem>
        </>
      }
      end={
        <button
          type="button"
          aria-pressed={maintenance}
          onClick={() => setMaintenance((value) => !value)}
          className="inline-flex shrink-0 cursor-pointer items-center rounded-md px-1.5 py-0.5 text-xs font-normal whitespace-nowrap text-muted-foreground transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {maintenance ? "Clear maintenance" : "Simulate maintenance"}
        </button>
      }
    />
  )
}

export default UtilityBarExample
