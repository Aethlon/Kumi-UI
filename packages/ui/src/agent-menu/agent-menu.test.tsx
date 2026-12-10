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

  it("example readout follows selection", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open actions for Researcher" }))
    fireEvent.click(screen.getByRole("menuitem", { name: /Pause run/ }))
    expect(screen.getByText(/LAST ACTION \/ PAUSE/)).toBeTruthy()
  })
})
