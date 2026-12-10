import * as React from "react"

import { DomTree } from "@kumi/ui/dom-tree"

export default function DomTreeDemo() {
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <DomTree
        title="Elements"
        onSelectNode={(n) => setLast(n.tag)}
        nodes={[
          { id: "html", tag: "html", attributes: { lang: "en" }, children: [
            { id: "body", tag: "body", children: [
              { id: "main", tag: "main", attributes: { id: "app", class: "shell" }, children: [
                { id: "h1", tag: "h1", text: "Checkout" },
                { id: "form", tag: "form", attributes: { method: "post" }, children: [
                  { id: "email", tag: "input", attributes: { type: "email", name: "email" } },
                  { id: "pay", tag: "button", attributes: { type: "submit" }, text: "Pay now" },
                ]},
              ]},
            ]},
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
