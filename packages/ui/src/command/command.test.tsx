/* Smoke test over the canonical example plus interaction assertions on the
   filtered/active state (never animation timing). */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command"
import Example from "./examples/command"

const Story = () => <Example />

function Palette({ onSelect }: { onSelect?: (value: string) => void }) {
  return (
    <Command label="Commands">
      <CommandInput placeholder="Search commands" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem value="deploy" onSelect={() => onSelect?.("deploy")}>
            Deploy relay
          </CommandItem>
          <CommandItem value="pause" onSelect={() => onSelect?.("pause")}>
            Pause telemetry
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

describe("command", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("filters items from the input and reports selection", () => {
    const onSelect = vi.fn()
    render(<Palette onSelect={onSelect} />)
    const input = screen.getByPlaceholderText("Search commands")
    fireEvent.change(input, { target: { value: "pause" } })
    expect(screen.queryByText("Deploy relay")).toBeNull()
    expect(screen.getByText("Pause telemetry")).toBeTruthy()

    fireEvent.click(screen.getByText("Pause telemetry"))
    expect(onSelect).toHaveBeenCalledWith("pause")
  })

  it("gives items and the input eased state tweens and 44px coarse targets", () => {
    render(<Palette />)
    const item = screen.getByRole("option", { name: /Deploy relay/ })
    expect(item.className).toContain("transition-[background-color,color,transform]")
    expect(item.className).toContain("duration-150")
    expect(item.className).toContain("pointer-coarse:min-h-11")
    const input = screen.getByPlaceholderText("Search commands")
    expect(input.className).toContain("pointer-coarse:min-h-11")
    expect(input.className).toContain("focus-visible:ring-3")
  })

  it("example readout tracks the active command", () => {
    render(<Story />)
    expect(screen.getByText(/ACTIVE \/ DEPLOY-RELAY/)).toBeTruthy()
    fireEvent.click(screen.getByText("Purge logs"))
    expect(screen.getByText(/LAST \/ PURGE-LOGS/)).toBeTruthy()
  })
})
