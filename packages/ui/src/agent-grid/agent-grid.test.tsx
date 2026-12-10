import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentGrid } from "./agent-grid"
import { agentGridTileVariants, agentGridVariants } from "./agent-grid.variants"
import type { AgentGridItem } from "./agent-grid.types"
import Example from "./examples/agent-grid"

afterEach(cleanup)

const AGENTS: AgentGridItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", status: "idle" },
]

describe("AgentGrid", () => {
  it("renders uniform tiles with status pills", () => {
    const { container } = render(<AgentGrid agents={AGENTS} title="Fleet" />)
    expect(container.querySelectorAll('[data-slot="agent-grid-item"]')).toHaveLength(2)
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("ATLAS-2")).toBeTruthy()
    expect(screen.getByText("2")).toBeTruthy()
  })

  it("shows the empty label when there are no agents", () => {
    render(<AgentGrid agents={[]} emptyLabel="No fleet" />)
    expect(screen.getByText("No fleet")).toBeTruthy()
  })

  it("exposes token-only variants at every column count", () => {
    expect(agentGridVariants({ columns: "2" })).toContain("grid-cols-2")
    expect(agentGridVariants({ columns: "4" })).toContain("lg:grid-cols-4")
    expect(agentGridTileVariants({ state: "selected" })).toContain("bg-accent/70")
  })
})

describe("AgentGridExample", () => {
  it("selects tiles and cycles the column count", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Beacon" }))
    expect(screen.getByText(/selected beacon/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cycle columns" }))
    expect(screen.getByText(/4 cols/)).toBeTruthy()
  })

  it("staggers the tile entrance and keeps selection as a motion state", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    fireEvent.click(screen.getByRole("button", { name: "Beacon" }))
    const selected = container.querySelector('[data-slot="agent-grid-item"][data-selected]')
    expect(selected).toBeTruthy()
    const tile = selected?.querySelector('[data-slot="agent-grid-tile"]')
    expect(tile?.getAttribute("aria-current")).toBe("true")
    expect(tile?.className).toContain("active:scale-[0.98]")
  })
})
