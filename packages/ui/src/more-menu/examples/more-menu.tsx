import * as React from "react"

import { MoreMenu } from "@kumi/ui/more-menu"
import { Button } from "@kumi/ui/button"

export default function MoreMenuDemo() {
  const [last, setLast] = React.useState("none")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline">Open relay</Button>
        <MoreMenu onSelect={(id) => setLast(id)} />
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST ACTION / {last.toUpperCase()}
      </p>
    </div>
  )
}
