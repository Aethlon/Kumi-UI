import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

export default function InputGroupDemo() {
  return (
    <div className="grid max-w-sm gap-3">
      <InputGroup>
        <InputGroupInput placeholder="Search relays" />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Vector store" />
        <InputGroupAddon align="inline-end">⌘K</InputGroupAddon>
      </InputGroup>
    </div>
  )
}
