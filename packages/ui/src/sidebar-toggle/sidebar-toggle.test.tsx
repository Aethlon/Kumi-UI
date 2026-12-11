import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SidebarToggle } from "./sidebar-toggle"
import Example from "./examples/sidebar-toggle"

describe("SidebarToggle", () => {
  it("renders the example with an expanded toggle", () => {
    render(<Example />)
    const toggle = screen.getAllByRole("button", { name: "Toggle sidebar" })[0]
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByText("SIDEBAR / OPEN")).toBeTruthy()
    expect(toggle.getAttribute("data-expanded")).toBe("true")
  })

  it("toggles aria-expanded and emits the next state", () => {
    const onExpandedChange = vi.fn()
    render(<SidebarToggle onExpandedChange={onExpandedChange} />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    fireEvent.click(toggle)
    expect(onExpandedChange).toHaveBeenCalledWith(false)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(toggle.getAttribute("data-expanded")).toBe("false")
    fireEvent.click(toggle)
    expect(onExpandedChange).toHaveBeenCalledWith(true)
    expect(toggle.getAttribute("data-expanded")).toBe("true")
  })

  it("crossfades both state icons instead of swapping instantly", () => {
    render(<SidebarToggle />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    const icons = toggle.querySelectorAll("svg")
    expect(icons.length).toBeGreaterThanOrEqual(2)
    // Crossfade wrappers carry opacity/transform transitions (state, not timing).
    expect(toggle.innerHTML).toContain("transition-[opacity,transform]")
    expect(toggle.innerHTML).toContain("opacity-100")
    expect(toggle.innerHTML).toContain("opacity-0")
  })

  it("honors controlled state, controlsId and disabled", () => {
    render(<SidebarToggle expanded={false} controlsId="sb" disabled />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(toggle.getAttribute("aria-controls")).toBe("sb")
    expect((toggle as HTMLButtonElement).disabled).toBe(true)
  })

  it("shows a text label when showLabel is set", () => {
    render(<SidebarToggle showLabel defaultExpanded={false} />)
    expect(screen.getByText("Show sidebar")).toBeTruthy()
  })
})
