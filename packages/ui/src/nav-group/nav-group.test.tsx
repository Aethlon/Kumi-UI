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

  it("shows a badge count beside the label", () => {
    render(
      <NavGroup label="Library" badge={12}>
        <a href="/files">Files</a>
      </NavGroup>,
    )
    expect(screen.getByText("12")).toBeTruthy()
  })
})
