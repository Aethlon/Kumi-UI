import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { MoreHorizontalIcon } from "@/lib/icons"

export default function TooltipDemo() {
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
        <TooltipContent>
          More options
          <Kbd>⌘M</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
