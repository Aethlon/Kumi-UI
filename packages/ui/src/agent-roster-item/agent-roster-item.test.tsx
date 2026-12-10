import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgentRosterItem } from "./agent-roster-item"
import { agentRosterItemVariants } from "./agent-roster-item.variants"
import Example from "./examples/agent-roster-item"

const AGENT = { name: "Researcher", role: "Web research", task: "SCAN / 24 SOURCES", status: "running" as const, model: "spark-4" }

describe("AgentRosterItem", () => {
  it("renders identity, task and status", () => {
    render(
      <ul>
        <AgentRosterItem agent={AGENT} />
      </ul>,
    )
    expect(screen.getByText("Researcher")).toBeTruthy()
    expect(screen.getByText("SCAN / 24 SOURCES")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("fires onSelect and exposes pressed state", () => {
    const onSelect = vi.fn()
    render(
      <ul>
        <AgentRosterItem agent={AGENT} selected onSelect={onSelect} />
      </ul>,
    )
    const row = screen.getByRole("button", { name: /Researcher/ })
    expect(row.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(AGENT)
  })

  it("marks selection on the row and slides the trailing arrow", () => {
    const { container, rerender } = render(
      <ul>
        <AgentRosterItem agent={AGENT} selected onSelect={() => undefined} />
      </ul>,
    )
    const row = container.querySelector('[data-slot="agent-roster-item"]')
    expect(row?.getAttribute("data-selected")).toBe("true")
    expect(row?.getAttribute("data-status")).toBe("running")
    expect(container.querySelector("svg")?.getAttribute("class")).toContain("translate-x-0.5")

    rerender(
      <ul>
        <AgentRosterItem agent={AGENT} onSelect={() => undefined} />
      </ul>,
    )
    expect(row?.getAttribute("data-selected")).toBeNull()
    expect(container.querySelector("svg")?.getAttribute("class")).toContain("opacity-0")
  })

  it("keeps eased press feedback and a 44px touch target on selectable rows", () => {
    render(
      <ul>
        <AgentRosterItem agent={AGENT} onSelect={() => undefined} />
      </ul>,
    )
    const row = screen.getByRole("button", { name: /Researcher/ })
    expect(row.className).toContain("active:scale-[0.99]")
    expect(row.className).toContain("duration-200")
    expect(row.className).toContain("min-h-11")
    expect(row.className).toContain("focus-visible:ring-3")
  })

  it("selected variant uses the muted well", () => {
    expect(agentRosterItemVariants({ selected: true })).toContain("bg-muted/80")
    expect(agentRosterItemVariants()).toContain("ease-[var(--ease-snappy)]")
  })

  it("example selection follows the clicked row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByText("SELECTED / SCOUT")).toBeTruthy()
  })
})
