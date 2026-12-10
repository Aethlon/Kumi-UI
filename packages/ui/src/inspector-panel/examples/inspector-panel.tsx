import * as React from "react"

import { InspectorPanel } from "@kumi/ui/inspector-panel"

export default function InspectorPanelDemo() {
  const [closed, setClosed] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      {closed ? (
        <button type="button" onClick={() => setClosed(false)} className="w-fit rounded-lg px-2 py-1 text-sm font-normal text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
          Reopen inspector
        </button>
      ) : (
        <InspectorPanel
          title="Relay 0420"
          description="INSPECT / EU-B4"
          footerNote="UPDATED 08:42 UTC"
          onClose={() => setClosed(true)}
          sections={[
            { id: "props", title: "Properties", rows: [
              { id: "region", label: "Region", value: "EU West" },
              { id: "tier", label: "Tier", value: "Dedicated" },
            ]},
            { id: "tele", title: "Telemetry", defaultOpen: false, rows: [
              { id: "lat", label: "Latency", value: "38 ms", meta: "P95" },
              { id: "err", label: "Errors", value: "0.02%" },
            ]},
          ]}
        />
      )}
    </div>
  )
}
