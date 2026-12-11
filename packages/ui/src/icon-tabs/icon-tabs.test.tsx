import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { IconTabs, IconTabsContent, IconTabsList, IconTabsTrigger } from "./icon-tabs"

function Fixture() {
  return (
    <IconTabs defaultValue="home">
      <IconTabsList aria-label="Workspace view">
        <IconTabsTrigger value="home" label="Home">
          <span data-testid="icon-home" />
        </IconTabsTrigger>
        <IconTabsTrigger value="alerts" label="Alerts">
          <span data-testid="icon-alerts" />
        </IconTabsTrigger>
        <IconTabsTrigger value="settings" label="Settings" disabled>
          <span data-testid="icon-settings" />
        </IconTabsTrigger>
      </IconTabsList>
      <IconTabsContent value="home">Home panel</IconTabsContent>
      <IconTabsContent value="alerts">Alerts panel</IconTabsContent>
      <IconTabsContent value="settings">Settings panel</IconTabsContent>
    </IconTabs>
  )
}

describe("IconTabs", () => {
  it("names icon-only tabs from their label", () => {
    render(<Fixture />)
    expect(screen.getByRole("tab", { name: "Home" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByRole("tab", { name: "Alerts" })).toBeTruthy()
    expect(screen.getByText("Home panel")).toBeTruthy()
  })

  it("switches panels on click", () => {
    render(<Fixture />)
    fireEvent.click(screen.getByRole("tab", { name: "Alerts" }))
    expect(screen.getByRole("tab", { name: "Alerts" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("Alerts panel")).toBeTruthy()
  })

  it("uses roving tabindex with arrow-key activation", async () => {
    render(<Fixture />)
    const home = screen.getByRole("tab", { name: "Home" })
    expect(home.tabIndex).toBe(0)
    expect(screen.getByRole("tab", { name: "Alerts" }).tabIndex).toBe(-1)
    home.focus()
    // Base UI focuses the next tab in a microtask; flush it inside act.
    await act(async () => {
      fireEvent.keyDown(home, { key: "ArrowRight" })
    })
    expect(screen.getByRole("tab", { name: "Alerts" }).getAttribute("aria-selected")).toBe("true")
  })

  it("gives triggers a 44px touch target with press feedback and animates the active panel", () => {
    const { container } = render(<Fixture />)
    const home = screen.getByRole("tab", { name: "Home" })
    expect(home.className).toContain("min-h-11")
    expect(home.className).toContain("active:scale-[0.98]")
    const panel = container.querySelector('[data-slot="icon-tabs-content"]')
    expect(panel?.className).toContain("data-active:s02-pop-in")
    expect(panel?.className).toContain("motion-reduce:animate-none")
  })

  it("exposes data-slot hooks", () => {
    const { container } = render(<Fixture />)
    expect(container.querySelector('[data-slot="icon-tabs"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="icon-tabs-list"]')).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="icon-tabs-trigger"]').length).toBe(3)
  })
})
