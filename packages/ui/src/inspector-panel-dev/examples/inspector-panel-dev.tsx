import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { InspectorPanelDev } from "@kumi/ui/inspector-panel-dev"

export default function InspectorPanelDevDemo() {
  const [selected, setSelected] = React.useState("props")
  const [closed, setClosed] = React.useState(false)
  if (closed) {
    return (
      <button type="button" onClick={() => setClosed(false)} className="w-fit rounded-lg px-2 py-1 text-sm font-normal text-brand outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
        Reopen inspector
      </button>
    )
  }
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <InspectorPanelDev
        title="App Shell"
        subtitle="INSPECT / DEV"
        footerNote="UPDATED 08:42 UTC"
        selectedSectionId={selected}
        onSelectSection={setSelected}
        onClose={() => setClosed(true)}
        sections={[
          { id: "props", title: "Props", meta: "4", rows: [
            { id: "theme", label: "theme", value: '"dark"', meta: "string" },
            { id: "density", label: "density", value: '"comfortable"', meta: "string" },
          ]},
          { id: "state", title: "State", meta: "12 KEYS", content: (
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline">user: signed-in</Badge>
              <Badge variant="outline">cart: 3 items</Badge>
              <Badge variant="outline">route: /dev</Badge>
            </div>
          )},
          { id: "perf", title: "Performance", meta: "P95", defaultOpen: false, rows: [
            { id: "fps", label: "fps", value: "60", meta: "median" },
            { id: "long", label: "long tasks", value: "2 / 5s" },
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">SELECTED SECTION: {selected.toUpperCase()}</p>
    </div>
  )
}
