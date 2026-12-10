import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ProgressNav } from "@kumi/ui/progress-nav"

const items = [
  { id: "workspace", label: "Workspace", description: "Name and region" },
  { id: "relay", label: "Relay", description: "Node and channel" },
  { id: "keys", label: "Keys", description: "API credentials" },
  { id: "launch", label: "Launch", description: "Review and enable" },
]

export default function ProgressNavExample() {
  const [current, setCurrent] = React.useState(1)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ProgressNav
        items={items}
        current={current}
        label="Setup"
        onSelect={(index) => setCurrent(index)}
      />
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          disabled={current === items.length - 1}
          onClick={() => setCurrent((value) => Math.min(items.length - 1, value + 1))}
        >
          Mark step done
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          CURRENT / {items[current]?.id.toUpperCase()}
        </span>
      </div>
    </div>
  )
}

export { ProgressNavExample }
