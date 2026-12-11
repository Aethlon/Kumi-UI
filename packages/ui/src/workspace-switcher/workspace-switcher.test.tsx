import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WorkspaceSwitcher } from "./workspace-switcher"
import { workspaceSwitcherVariants } from "./workspace-switcher.variants"
import Example from "./examples/workspace-switcher"

const WORKSPACES = [
  { id: "acme", name: "Acme Labs", plan: "Team" },
  { id: "personal", name: "Personal", plan: "Free" },
]

describe("WorkspaceSwitcher", () => {
  it("renders the current workspace in the trigger", () => {
    render(<WorkspaceSwitcher workspaces={WORKSPACES} />)
    expect(screen.getByRole("button", { name: /Switch workspace, current Acme Labs/ })).toBeTruthy()
    expect(screen.getByText("Team")).toBeTruthy()
  })

  it("checks the current workspace and switches on selection", () => {
    const onValueChange = vi.fn()
    render(<WorkspaceSwitcher workspaces={WORKSPACES} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Switch workspace, current Acme Labs/ }))
    const personal = screen.getByRole("menuitemradio", { name: /Personal/ })
    expect(personal.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(personal)
    expect(onValueChange).toHaveBeenCalledWith("personal", expect.objectContaining({ name: "Personal" }))
    expect(screen.getByRole("button", { name: /Switch workspace, current Personal/ })).toBeTruthy()
  })

  it("fires onCreate from the create item", () => {
    const onCreate = vi.fn()
    render(<WorkspaceSwitcher workspaces={WORKSPACES} onCreate={onCreate} />)
    fireEvent.click(screen.getByRole("button", { name: /current Acme Labs/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Create workspace/ }))
    expect(onCreate).toHaveBeenCalledTimes(1)
  })

  it("supports panel variant classes", () => {
    expect(workspaceSwitcherVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("caps the menu at the viewport width and gives items coarse 44px targets", () => {
    render(<WorkspaceSwitcher workspaces={WORKSPACES} />)
    fireEvent.click(screen.getByRole("button", { name: /current Acme Labs/ }))
    const menu = screen.getByRole("menu")
    expect(menu.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(menu.className).toContain("pointer-coarse:[&_[data-slot=dropdown-menu-radio-item]]:min-h-11")
    const trigger = screen.getByRole("button", { name: /current Acme Labs/ })
    const caret = trigger.querySelectorAll("svg")[trigger.querySelectorAll("svg").length - 1]
    expect(caret?.getAttribute("class") ?? "").toContain("group-data-popup-open:rotate-180")
  })

  it("living example carries the autoplay hook", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay]')).toBeTruthy()
  })

  it("example creates and selects a new workspace", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /current Acme Labs/ }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Create workspace/ }))
    expect(screen.getByText("WORKSPACE / WORKSPACE 3 · 3 TOTAL")).toBeTruthy()
  })
})
