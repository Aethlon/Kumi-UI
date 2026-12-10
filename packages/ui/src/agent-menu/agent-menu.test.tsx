import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentMenu } from "./agent-menu"
import { agentMenuVariants } from "./agent-menu.variants"
import Example from "./examples/agent-menu"

describe("AgentMenu", () => {
  it("opens run actions and reports a destructive stop", () => {
    const onSelect = vi.fn()
    render(<AgentMenu agentName="Researcher" onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Open actions for Researcher" }))
    expect(screen.getByRole("menuitem", { name: /Pause run/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("menuitem", { name: /Stop run/ }))
    expect(onSelect).toHaveBeenCalledWith("stop", expect.objectContaining({ destructive: true }))
  })

  it("flips to Resume when paused", () => {
    render(<AgentMenu agentName="Researcher" status="paused" />)
    fireEvent.click(screen.getByRole("button", { name: /Open actions/ }))
    expect(screen.getByRole("menuitem", { name: /Resume run/ })).toBeTruthy()
  })

  it("supports custom items without the default separator stop", () => {
    render(<AgentMenu items={[{ id: "audit", label: "Audit log" }]} />)
    fireEvent.click(screen.getByRole("button", { name: /Open actions/ }))
    expect(screen.getByRole("menuitem", { name: /Audit log/ })).toBeTruthy()
    expect(screen.queryByRole("menuitem", { name: /Stop run/ })).toBeNull()
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentMenuVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("stages menu motion and rotates the trigger chevron when open", () => {
    render(<AgentMenu agentName="Researcher" />)
    const trigger = screen.getByRole("button", { name: /Open actions/ })
    const chevron = trigger.querySelector("svg[class*='rotate-180']")
    expect(chevron?.getAttribute("class")).toContain("group-data-popup-open:rotate-180")
    expect(chevron?.getAttribute("class")).toContain("motion-reduce:transition-none")

    fireEvent.click(trigger)
    const popup = document.querySelector('[data-slot="dropdown-menu-content"]')
    // Enter/exit tiers come from the shared menu primitive; the folder owns
    // the touch sizing and the trigger affordance.
    expect(popup?.className).toContain("data-open:s02-menu-in")
    expect(popup?.className).toContain("data-closed:s02-menu-out")
    expect(popup?.className).toContain("s02-list-in")
    expect(popup?.className).toContain("pointer-coarse:")
  })

  it("closes the menu on Escape", () => {
    render(<AgentMenu agentName="Researcher" />)
    fireEvent.click(screen.getByRole("button", { name: /Open actions/ }))
    expect(screen.getByRole("menuitem", { name: /Pause run/ })).toBeTruthy()
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    expect(screen.queryByRole("menuitem", { name: /Pause run/ })).toBeNull()
  })

  it("example readout follows selection", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    fireEvent.click(screen.getByRole("button", { name: "Open actions for Researcher" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Pause run/ }))
    expect(screen.getByText(/LAST ACTION \/ PAUSE/)).toBeTruthy()
  })
})
