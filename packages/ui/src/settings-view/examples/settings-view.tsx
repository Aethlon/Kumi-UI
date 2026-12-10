import * as React from "react"

import { SettingsView } from "@kumi/ui/settings-view"

function SettingsViewExample() {
  const [last, setLast] = React.useState("none")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <SettingsView onRowChange={(_sectionId, row, checked) => setLast(`${row.id}=${checked ? "on" : "off"}`)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST CHANGE / {last.toUpperCase()}
      </p>
    </div>
  )
}

export { SettingsViewExample }
export default SettingsViewExample
