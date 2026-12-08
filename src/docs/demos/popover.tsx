import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Open popover
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Coordinate buffer</PopoverTitle>
          <PopoverDescription>
            Copy grid coordinates to the relay operator.
          </PopoverDescription>
        </PopoverHeader>
        <div className="font-dotmatrix text-xs text-muted-foreground">
          37.42 / -122.08
        </div>
        <Button size="sm">Copy coordinates</Button>
      </PopoverContent>
    </Popover>
  )
}
