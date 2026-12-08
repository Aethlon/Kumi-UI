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

  return (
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
    </TooltipProvider>
  )
}
