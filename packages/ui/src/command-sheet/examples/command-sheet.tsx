import * as React from "react"

import { CommandSheet } from "@kumi/ui/command-sheet"

export default function CommandSheetDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <CommandSheet onSelect={(id) => setLast(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST COMMAND / {last.toUpperCase()}
      </p>
    </div>
  )
}
