import * as React from "react"

import { ExportMenu } from "@kumi/ui/export-menu"

export default function ExportMenuDemo() {
  const [format, setFormat] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <ExportMenu onSelect={(id) => setFormat(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        FORMAT / {format.toUpperCase()}
      </p>
    </div>
  )
}
