import * as React from "react"

import { StateInspector } from "@kumi/ui/state-inspector"

export default function StateInspectorDemo() {
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <StateInspector
        title="App State"
        onSelectNode={(n) => setLast(n.id)}
        nodes={[
          { id: "session", label: "session", value: { user: "ada", role: "admin" }, children: [
            { id: "session.user", label: "user", value: "ada@kumi.dev" },
            { id: "session.role", label: "role", value: "admin" },
            { id: "session.mfa", label: "mfaEnabled", value: true },
          ]},
          { id: "cart", label: "cart", value: [1, 2, 3], children: [
            { id: "cart.count", label: "count", value: 3 },
            { id: "cart.total", label: "totalCents", value: 12900 },
          ]},
          { id: "route", label: "route", value: "/orders/42" },
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
