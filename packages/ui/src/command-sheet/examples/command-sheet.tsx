import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CommandSheet } from "@kumi/ui/command-sheet"

export default function CommandSheetDemo() {
  const [last, setLast] = React.useState("none")
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open commands
      </Button>
      <CommandSheet
        open={open}
        onOpenChange={setOpen}
        onSelect={(id) => setLast(id)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST COMMAND / {last.toUpperCase()} · CTRL K TO TOGGLE
      </p>
    </div>
  )
}
