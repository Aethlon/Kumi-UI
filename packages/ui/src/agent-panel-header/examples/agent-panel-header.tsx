import * as React from "react"
import { ArrowClockwise } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { AgentBadge } from "@kumi/ui/agent-badge"
import { AgentPanelHeader } from "@kumi/ui/agent-panel-header"

export default function AgentPanelHeaderExample() {
  const [refreshes, setRefreshes] = React.useState(0)
  const [sticky, setSticky] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <div className="overflow-hidden rounded-xl border border-border/35 bg-card">
        <AgentPanelHeader
          title="Atlas"
          agentName="Atlas"
          subtitle="Indexer — workspace sources"
          meta="RUN #A013F · 00:04:12"
          count={14}
          status="running"
          sticky={sticky}
          badges={<AgentBadge model="ATLAS-2" tone="sky" size="sm" />}
          actions={
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="min-h-9 sm:min-h-7"
              onClick={() => setRefreshes((current) => current + 1)}
            >
              <ArrowClockwise data-icon="inline-start" weight="light" />
              Refresh
            </Button>
          }
        />
        <p className="px-3.5 py-3 text-sm font-normal text-muted-foreground sm:px-4">
          Panel body sits below the header hairline. Refreshes so far: {refreshes}.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={sticky ? "default" : "secondary"}
          aria-pressed={sticky}
          className="min-h-9 sm:min-h-7"
          onClick={() => setSticky((current) => !current)}
        >
          Sticky header
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          Refreshes / {refreshes}
        </span>
      </div>
    </div>
  )
}
