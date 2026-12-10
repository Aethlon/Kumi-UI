import * as React from "react"

import { TreeInspector } from "@kumi/ui/tree-inspector"

export default function TreeInspectorDemo() {
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <TreeInspector
        title="Render Tree"
        onSelectNode={(n) => setLast(`${n.label}${n.meta ? ` (${n.meta})` : ""}`)}
        nodes={[
          { id: "root", label: "RootLayout", kind: "server", children: [
            { id: "providers", label: "Providers", kind: "provider", children: [
              { id: "theme", label: "ThemeProvider", kind: "client" },
              { id: "query", label: "QueryClient", kind: "client" },
            ]},
            { id: "page", label: "DashboardPage", kind: "server", meta: "3.2ms", children: [
              { id: "chart", label: "RevenueChart", kind: "client", meta: "12 renders" },
            ]},
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
