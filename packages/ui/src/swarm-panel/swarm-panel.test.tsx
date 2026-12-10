import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SwarmPanel } from "./swarm-panel"
import { SwarmPanelExample } from "./examples/swarm-panel"

describe("SwarmPanel", () => {
  it("renders members with roles and exposes a data-slot", () => {
    const { container } = render(
      <SwarmPanel
        title="Release swarm"
        members={[
          { id: "scout", name: "Scout", role: "RESEARCH", status: "running", task: "Mapping" },
          { id: "scribe", name: "Scribe", role: "RESEARCHER", status: "done" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="swarm-panel"]')).toBeTruthy()
    expect(screen.getByText("Scout")).toBeTruthy()
    expect(screen.getAllByText(/RESEARCH/).length).toBe(2)
  })

  it("shows an empty state when there are no members", () => {
    render(<SwarmPanel members={[]} />)
    expect(screen.getByText("No swarm members yet.")).toBeTruthy()
  })

  it("staggers the roster, tweens status and keeps advance at touch size", () => {
    const { container } = render(
      <SwarmPanel
        members={[{ id: "a", name: "Scout", role: "RESEARCH", status: "running" }]}
        onAdvanceMember={() => {}}
      />,
    )
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()
    expect(container.querySelectorAll('[data-motion="status"]').length).toBeGreaterThanOrEqual(2)
    const advance = screen.getByRole("button", { name: "Advance Scout" })
    expect(advance.className).toContain("min-h-11")
    expect(advance.className).toContain("active:scale-90")
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
  })

  it("advances a member status from the interactive example", () => {
    const { container } = render(<SwarmPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance Scout" }))
    const pills = container.querySelectorAll('[data-slot="agent-status-pill"]')
    expect([...pills].some((p) => p.getAttribute("data-status") === "waiting")).toBe(true)
  })
})
