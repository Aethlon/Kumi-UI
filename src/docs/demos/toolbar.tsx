import { ArrowClockwise, Copy } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Toolbar, ToolbarSeparator } from "@/components/ui/toolbar"
import { CheckIcon } from "@/lib/icons"

export default function ToolbarDemo() {
  return (
    <Toolbar label="Selection actions">
      <Button variant="ghost" size="sm"><CheckIcon />Approve</Button>
      <Button variant="ghost" size="sm"><Copy weight="light" />Duplicate</Button>
      <ToolbarSeparator />
      <Button variant="ghost" size="sm"><ArrowClockwise weight="light" />Retry</Button>
    </Toolbar>
  )
}
