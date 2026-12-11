import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NavGroup } from "./nav-group"

describe("NavGroup", () => {
  it("starts closed, then expands on trigger click", () => {
    render(
      <NavGroup label="Library">
        <a href="/files">Files</a>
      </NavGroup>,
    )
    const trigger = screen.getByRole("button", { name: /Library/ })
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("link", { name: "Files" })).toBeNull()

    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
  })

  it("honours defaultOpen and reports toggles via onOpenChange", () => {
    const onOpenChange = vi.fn()
    render(
      <NavGroup label="Library" defaultOpen onOpenChange={onOpenChange}>
        <a href="/files">Files</a>
      </NavGroup>,
    )
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Library/ }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByRole("link", { name: "Files" })).toBeNull()
  })

  it("supports controlled open state", () => {
    render(
      <NavGroup label="Library" open onOpenChange={() => undefined}>
        <a href="/files">Files</a>
      </NavGroup>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Library/ }))
    // Controlled: parent decides, so the group stays open.
    expect(screen.getByRole("link", { name: "Files" })).toBeTruthy()
  })

  it("stages the reveal on a grid-rows wrapper and inerts closed content", () => {
    const { container, rerender } = render(
      <NavGroup label="Library">
        <a href="/files">Files</a>
      </NavGroup>,
    )
    const root = container.querySelector('[data-slot="nav-group"]')
    const content = container.querySelector('[data-slot="nav-group-content"]')
    expect(root?.getAttribute("data-closed")).toBe("true")
    expect(content?.getAttribute("data-closed")).toBe("true")
    expect(content?.className).toContain("grid-rows-[0fr]")
    expect(content?.className).toContain("opacity-0")
    expect(content?.querySelector("div")?.hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: /Library/ }))
    expect(root?.getAttribute("data-open")).toBe("true")
    expect(content?.getAttribute("data-open")).toBe("true")
    expect(content?.className).toContain("grid-rows-[1fr]")
    expect(content?.className).toContain("opacity-100")
    expect(content?.querySelector("div")?.hasAttribute("inert")).toBe(false)
    rerender(
      <NavGroup label="Library">
        <a href="/files">Files</a>
      </NavGroup>,
    )
  })

  it("gives the trigger a 44px touch target with an eased press state", () => {
    render(
      <NavGroup label="Library">
        <a href="/files">Files</a>
      </NavGroup>,
    )
    const trigger = screen.getByRole("button", { name: /Library/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.99]")
    expect(trigger.className).toContain("motion-reduce:transition-none")
  })

  it("shows a badge count beside the label", () => {
    render(
      <NavGroup label="Library" badge={12}>
        <a href="/files">Files</a>
      </NavGroup>,
    )
    expect(screen.getByText("12")).toBeTruthy()
  })
})
