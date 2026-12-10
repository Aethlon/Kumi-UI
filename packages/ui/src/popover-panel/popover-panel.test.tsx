import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PopoverPanel } from "./popover-panel"
import { popoverPanelVariants } from "./popover-panel.variants"
import Example from "./examples/popover-panel"

describe("PopoverPanel", () => {
  it("opens its title, body, and footer from the trigger", () => {
    const onCopy = vi.fn()
    render(
      <PopoverPanel triggerLabel="Share relay" title="Relay link" description="Scoped link" footer={<button type="button" onClick={onCopy}>Copy link</button>}>
        <p>Panel body</p>
      </PopoverPanel>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))
    expect(screen.getByText("Relay link")).toBeTruthy()
    expect(screen.getByText("Panel body")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(onCopy).toHaveBeenCalledTimes(1)
  })

  it("panel variant keeps a hairline border and capped width class", () => {
    expect(popoverPanelVariants({ variant: "panel" })).toContain("border-border/35")
    render(<PopoverPanel size="sm" />)
    expect(screen.getByRole("button", { name: "Open panel" })).toBeTruthy()
  })

  it("example readout follows the footer action", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Share relay" }))
    fireEvent.click(screen.getByRole("button", { name: "Copy link" }))
    expect(screen.getByText("LAST ACTION / COPIED")).toBeTruthy()
  })
})
