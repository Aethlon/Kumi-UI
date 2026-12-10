import * as React from "react"

import { PropsInspector } from "@kumi/ui/props-inspector"

export default function PropsInspectorDemo() {
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <PropsInspector
        title="CheckoutButton props"
        onRowSelect={(r) => setLast(r.name)}
        rows={[
          { id: "label", name: "label", type: "string", value: '"Pay now"', required: true, description: "Button caption" },
          { id: "amount", name: "amountCents", type: "number", value: "12900", required: true },
          { id: "currency", name: "currency", type: '"USD" | "EUR"', value: '"USD"' },
          { id: "loading", name: "loading", type: "boolean", value: "false" },
          { id: "onPay", name: "onPay", type: "() => void", value: "(fn) => …", description: "Called on click" },
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
