import * as React from "react"

import { MenuTrigger, type MenuTriggerItem } from "@kumi/ui/menu-trigger"

const ITEMS: MenuTriggerItem[] = [
  { id: "duplicate", label: "Duplicate", shortcut: "Ctrl D" },
  { id: "rename", label: "Rename" },
  { id: "archive", label: "Archive" },
  { id: "delete", label: "Delete", destructive: true },
]

export default function MenuTriggerDemo() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex flex-col gap-3">
      <MenuTrigger label="Document actions" menuLabel="Document" items={ITEMS} onSelect={(id) => setLast(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
