import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DashboardShell } from "./dashboard-shell"
import Example from "./examples/dashboard-shell"

describe("DashboardShell", () => {
  it("renders its canonical example with the first section active", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="dashboard-shell"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Overview" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByText("Overview panel")).toBeTruthy()
    expect(screen.getByText("Miko Kato")).toBeTruthy()
  })

  it("switches sections and the header title from the rail", () => {
    const { container } = render(<Example />)
    const root = container.querySelector('[data-slot="dashboard-shell"]') as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Queue" }))
    expect(screen.getByRole("button", { name: "Queue" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByText("Queue panel")).toBeTruthy()
    expect(screen.getByText("Section / queue")).toBeTruthy()
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
    expect(
      container.querySelector('[data-slot="dashboard-shell-nav-item"][data-active]'),
    ).toBeTruthy()
  })

  it("collapses the composed sidebar rail", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Toggle sidebar" }))
    expect(
      container
        .querySelector('[data-slot="sidebar-layout"]')
        ?.getAttribute("data-collapsed"),
    ).toBe("true")
    expect(screen.queryByRole("button", { name: "Queue" })).toBeNull()
  })

  it("reports navigation through callbacks", () => {
    const onActiveChange = vi.fn()
    const onNavigate = vi.fn()
    render(
      <DashboardShell
        navItems={[{ id: "home", label: "Home" }]}
        onActiveChange={onActiveChange}
        onNavigate={onNavigate}
      >
        Body
      </DashboardShell>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Home" }))
    expect(onActiveChange).toHaveBeenCalledWith("home")
    expect(onNavigate).toHaveBeenCalledWith("home")
  })
})
