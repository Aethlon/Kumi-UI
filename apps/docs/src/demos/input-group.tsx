import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@kumi/ui/input-group"
import { Kbd } from "@kumi/ui/kbd"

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
