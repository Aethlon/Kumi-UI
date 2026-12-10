import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CollapseToggle } from "./collapse-toggle"
import Example from "./examples/collapse-toggle"

describe("CollapseToggle", () => {
  it("renders the example collapsed with an Expand name", () => {
    render(<Example />)
    const toggle = screen.getByRole("button", { name: "Expand Run details" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
  })

  it("toggles aria-expanded, name and callback", () => {
    const onExpandedChange = vi.fn()
    render(<CollapseToggle label="Advanced" onExpandedChange={onExpandedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Expand Advanced" }))
    expect(onExpandedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Collapse Advanced" }).getAttribute("aria-expanded")).toBe("true")
  })

  it("honors controlled state, controlsId and disabled", () => {
    render(<CollapseToggle label="Logs" expanded controlsId="logs" disabled />)
    const toggle = screen.getByRole("button", { name: "Collapse Logs" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.getAttribute("aria-controls")).toBe("logs")
    expect((toggle as HTMLButtonElement).disabled).toBe(true)
  })

  it("exposes data-slot", () => {
    const { container } = render(<CollapseToggle />)
    expect(container.querySelector('[data-slot="collapse-toggle"]')).toBeTruthy()
  })
})
