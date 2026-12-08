import { Button } from "@kumi/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@kumi/ui/dropdown-menu"
import { MoreHorizontalIcon } from "@kumi/icons"
import { useDemoValues } from "@kumi/ui/playground"

type DropdownMenuValues = {
  align: "start" | "center" | "end"
  side: "bottom" | "top" | "right" | "left"
}

export default function DropdownMenuDemo() {
  const v = useDemoValues<DropdownMenuValues>("dropdown-menu")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <MoreHorizontalIcon />
        Actions
      </DropdownMenuTrigger>
      <DropdownMenuContent align={v.align} side={v.side}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>RELAY-0420</DropdownMenuLabel>
          <DropdownMenuItem>
            Deploy
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>Inspect telemetry</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete relay</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
