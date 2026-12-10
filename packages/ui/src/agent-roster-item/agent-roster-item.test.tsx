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

  it("selected variant uses the muted well", () => {
    expect(agentRosterItemVariants({ selected: true })).toContain("bg-muted/80")
  })

  it("example selection follows the clicked row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByText("SELECTED / SCOUT")).toBeTruthy()
  })
})
