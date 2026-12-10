import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RailToggle } from "./rail-toggle"
import Example from "./examples/rail-toggle"

describe("RailToggle", () => {
  it("renders the example collapsed by default", () => {
    render(<Example />)
    const toggle = screen.getAllByRole("button", { name: "Toggle rail" })[0]
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(screen.getByText("RAIL · COLLAPSED")).toBeTruthy()
  })

  it("toggles aria-expanded and emits the next state", () => {
    const onExpandedChange = vi.fn()
    render(<RailToggle onExpandedChange={onExpandedChange} />)
    const toggle = screen.getByRole("button", { name: "Toggle rail" })
    fireEvent.click(toggle)
    expect(onExpandedChange).toHaveBeenCalledWith(true)
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.getAttribute("aria-pressed")).toBe("true")
  })

  it("honors controlled state, controlsId and disabled", () => {
    render(<RailToggle expanded controlsId="rail" disabled />)
    const toggle = screen.getByRole("button", { name: "Toggle rail" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(toggle.getAttribute("aria-controls")).toBe("rail")
    expect((toggle as HTMLButtonElement).disabled).toBe(true)
  })

  it("shows a text label when showLabel is set", () => {
    render(<RailToggle showLabel />)
    expect(screen.getByText("Expand rail")).toBeTruthy()
  })
})
