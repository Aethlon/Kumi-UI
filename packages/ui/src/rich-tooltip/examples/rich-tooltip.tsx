import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RichTooltip } from "@kumi/ui/rich-tooltip"

function ShortcutChip({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-muted-foreground">
      {children}
    </kbd>
  )
}

export function RichTooltipExample() {
  const [pinned, setPinned] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-6">
      <RichTooltip
        open={pinned}
        onOpenChange={setPinned}
        title="Deploy pipeline"
        description="Build, test and publish the release in one pass. Escape closes it."
        meta="run #A013F"
        shortcut={<ShortcutChip>⌘D</ShortcutChip>}
        triggerLabel="About deployments"
      >
        Deploy
      </RichTooltip>
      <RichTooltip
        variant="accent"
        title="Live telemetry"
        description="Streaming metrics from the active run lane."
        meta="08:42:10"
      />
      <RichTooltip
        size="sm"
        side="bottom"
        title="Undo send"
        description="Recall the message within the grace window."
      >
        Hover for undo
      </RichTooltip>
      <Button
        size="sm"
        variant="ghost"
        aria-pressed={pinned}
        onClick={() => setPinned((value) => !value)}
      >
        {pinned ? "Unpin deploy hint" : "Pin deploy hint"}
      </Button>
    </div>
  )
}

export default RichTooltipExample
