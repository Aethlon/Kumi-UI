import * as React from "react"

import { ComponentTree } from "@kumi/ui/component-tree"

export default function ComponentTreeDemo() {
  const [last, setLast] = React.useState("—")
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <ComponentTree
        title="Component Tree"
        onSelectNode={(n) => setLast(n.name)}
        nodes={[
          { id: "app", name: "App", filePath: "src/App.tsx", propsCount: 0, renderCount: 1, children: [
            { id: "shell", name: "AppShell", filePath: "src/shell/AppShell.tsx", propsCount: 3, renderCount: 1, children: [
              { id: "sidebar", name: "Sidebar", filePath: "src/nav/Sidebar.tsx", propsCount: 2, renderCount: 4 },
              { id: "main", name: "CheckoutPage", filePath: "src/pages/CheckoutPage.tsx", propsCount: 5, renderCount: 2, children: [
                { id: "pay", name: "CheckoutButton", filePath: "src/ui/CheckoutButton.tsx", propsCount: 4, renderCount: 9 },
              ]},
            ]},
          ]},
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">LAST SELECTED: {last}</p>
    </div>
  )
}
