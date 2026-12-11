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

  it("exposes data-state and a 44px coarse-pointer target", () => {
    render(<RailToggle />)
    const toggle = screen.getByRole("button", { name: "Toggle rail" })
    expect(toggle.getAttribute("data-state")).toBe("collapsed")
    expect(toggle.className).toContain("pointer-coarse:min-h-11")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("data-state")).toBe("expanded")
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
  })

  it("example rail follows the toggle state and hands over on interaction", () => {
    const { container } = render(<Example />)
    const loop = container.querySelector("[data-autoplay]") as HTMLElement
    expect(loop.getAttribute("data-autoplay")).toBe("static")
    expect(container.querySelector("#demo-rail")?.getAttribute("data-state")).toBe("collapsed")
    fireEvent.click(screen.getAllByRole("button", { name: "Toggle rail" })[0])
    expect(screen.getByText("RAIL · EXPANDED")).toBeTruthy()
    expect(container.querySelector("#demo-rail")?.getAttribute("data-state")).toBe("expanded")
    expect(loop.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
