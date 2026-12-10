import { ToolArgumentsView } from "@kumi/ui/tool-arguments-view"

export function ToolArgumentsViewExample() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <ToolArgumentsView
        args={{
          relay: "RELAY-0420",
          window: "15m",
          limit: 250,
          include_archived: false,
          region: "eu-central",
          trace: true,
        }}
      />
      <ToolArgumentsView args={{}} />
    </div>
  )
}
