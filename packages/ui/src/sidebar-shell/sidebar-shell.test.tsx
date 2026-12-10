import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SidebarShell } from "./sidebar-shell"
import Example from "./examples/sidebar-shell"

describe("SidebarShell", () => {
  it("renders its canonical example with sections and badges", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sidebar-shell"]')).toBeTruthy()
    const rail = container.querySelector('[data-slot="sidebar-shell-rail"]')
    expect(rail?.tagName).toBe("ASIDE")
    expect(rail?.getAttribute("data-rail-variant")).toBe("inset")
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
    expect(screen.getByText("Overview panel")).toBeTruthy()
  })

  it("switches the active item and main panel", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Queue/ }))
    expect(screen.getByRole("button", { name: /Queue/ }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByText("Queue panel")).toBeTruthy()
  })

  it("collapses to an icon rail with labelled buttons", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar rail" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(
      container.querySelector('[data-slot="sidebar-shell"]')?.getAttribute("data-collapsed"),
    ).toBe("true")
    expect(screen.queryByText("Settings")).toBeNull()
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy()
  })

  it("marks the controlled active item", () => {
    render(
      <SidebarShell
        sections={[{ id: "s", items: [{ id: "a", label: "Alpha" }] }]}
        activeId="a"
      >
        Body
      </SidebarShell>,
    )
    expect(screen.getByRole("button", { name: /Alpha/ }).getAttribute("aria-current")).toBe(
      "page",
    )
  })
})
