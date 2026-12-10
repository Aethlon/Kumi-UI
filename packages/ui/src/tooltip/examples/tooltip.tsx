import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Kbd } from "@kumi/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@kumi/ui/tooltip"
import { MoreHorizontalIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type TooltipValues = { side: "top" | "right" | "bottom" | "left" }

export default function TooltipDemo() {
  const v = useDemoValues<TooltipValues>("tooltip")
  const [pinned, setPinned] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="ghost" size="icon" aria-label="More options" />
            }
          >
            <MoreHorizontalIcon />
          </TooltipTrigger>
          <TooltipContent side={v.side}>
            More options
            <Kbd>⌘M</Kbd>
          </TooltipContent>
        </Tooltip>
        <Tooltip open={pinned} onOpenChange={setPinned}>
          <TooltipTrigger render={<Button variant="outline" size="sm" />}>
            Hover or focus me
          </TooltipTrigger>
          <TooltipContent side={v.side}>
            {pinned ? "Pinned open" : "Opens on hover and focus"}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <Button
        size="sm"
        variant="ghost"
        aria-pressed={pinned}
        onClick={() => setPinned((value) => !value)}
      >
        {pinned ? "Unpin tooltip" : "Pin tooltip"}
      </Button>
    </div>
  )
}
