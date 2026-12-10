import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SwarmStatus } from "./swarm-status"
import { SwarmStatusExample } from "./examples/swarm-status"

describe("SwarmStatus", () => {
  it("aggregates member counts and exposes a data-slot", () => {
    const { container } = render(
      <SwarmStatus
        label="Release swarm"
        members={[
          { id: "a", name: "Scout", status: "running" },
          { id: "b", name: "Scribe", status: "done" },
          { id: "c", name: "Checker", status: "waiting" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="swarm-status"]')).toBeTruthy()
    expect(screen.getByText("3 AGENTS")).toBeTruthy()
    expect(screen.getByText("33% DONE")).toBeTruthy()
  })

  it("shows an empty state when there are no members", () => {
    render(<SwarmStatus members={[]} />)
    expect(screen.getByText("No swarm members yet.")).toBeTruthy()
  })

  it("advances a member from the interactive example", () => {
    const { container } = render(<SwarmStatusExample />)
    expect(container.textContent).toMatch(/1\s*waiting/)
    fireEvent.click(screen.getByRole("button", { name: "Advance Scout" }))
    expect(container.textContent).toMatch(/2\s*waiting/)
  })

  it("rolls counts and eases the completion meter", () => {
    const { container } = render(
      <SwarmStatus members={[{ id: "a", name: "Scout", status: "running" }]} />,
    )
    expect(container.querySelectorAll('[data-motion="roll"]').length).toBeGreaterThanOrEqual(3)
    expect(container.querySelector('[data-motion="status"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
  })
})
