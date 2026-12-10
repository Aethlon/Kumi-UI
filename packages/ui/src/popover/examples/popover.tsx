import * as React from "react"

import { Button } from "@kumi/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@kumi/ui/popover"
import { useDemoValues } from "@kumi/ui/playground"

type PopoverValues = {
  align: "start" | "center" | "end"
  side: "bottom" | "top" | "right" | "left"
}

export default function PopoverDemo() {
  const v = useDemoValues<PopoverValues>("popover")
  const [last, setLast] = React.useState("none")

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open popover
      </PopoverTrigger>
      <PopoverContent align={v.align} side={v.side}>
        <PopoverHeader>
          <PopoverTitle>Coordinate buffer</PopoverTitle>
          <PopoverDescription>
            Copy grid coordinates to the relay operator.
          </PopoverDescription>
        </PopoverHeader>
        <div className="font-dotmatrix text-xs text-muted-foreground">
          37.42 / -122.08
        </div>
        <Button size="sm" onClick={() => setLast("copied")}>
          Copy coordinates
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          LAST ACTION / {last.toUpperCase()}
        </p>
      </PopoverContent>
    </Popover>
  )
}
