import { RichTooltip } from "@kumi/ui/rich-tooltip"

function ShortcutChip() {
  return (
    <kbd className="rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-muted-foreground">
      ⌘D
    </kbd>
  )
}

export function RichTooltipExample() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <RichTooltip
        title="Deploy pipeline"
        description="Build, test and publish the release in one pass."
        meta="run #A013F"
        shortcut={<ShortcutChip />}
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
    </div>
  )
}

export default RichTooltipExample
