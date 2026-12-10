import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentCardGrid } from "./agent-card-grid"
import { agentCardGridCardVariants, agentCardGridVariants } from "./agent-card-grid.variants"
import type { AgentCardGridItem } from "./agent-card-grid.types"
import Example from "./examples/agent-card-grid"

afterEach(cleanup)

const AGENTS: AgentCardGridItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", model: "ATLAS-2", task: "Indexing sources", meta: "RUN #A013F", progress: 72, status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", task: "Waiting for the next run", status: "idle" },
]

describe("AgentCardGrid", () => {
  it("renders info cards with tasks, progress and footers", () => {
    const { container } = render(<AgentCardGrid agents={AGENTS} title="Runs" />)
    expect(container.querySelectorAll('[data-slot="agent-card-grid-card"]')).toHaveLength(2)
    expect(screen.getByText("Indexing sources")).toBeTruthy()
    expect(screen.getByText("ATLAS-2")).toBeTruthy()
    expect(screen.getByText("RUN #A013F")).toBeTruthy()
    expect(screen.getByLabelText("Atlas progress")).toBeTruthy()
  })

  it("reports opens and marks the selected card", () => {
    const onOpen = vi.fn()
    render(<AgentCardGrid agents={AGENTS} selectedId="atlas" onOpen={onOpen} />)
    const open = screen.getByRole("button", { name: "Open Atlas" })
    expect(open.getAttribute("aria-current")).toBe("true")
    fireEvent.click(open)
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: "atlas" }))
  })

  it("clamps out-of-range progress", () => {
    render(<AgentCardGrid agents={[{ id: "x", name: "Xeno", progress: 140 }]} />)
    expect(screen.getByLabelText("Xeno progress").getAttribute("aria-valuenow")).toBe("100")
  })

  it("shows the empty label when there are no agents", () => {
    render(<AgentCardGrid agents={[]} emptyLabel="No runs" />)
    expect(screen.getByText("No runs")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentCardGridVariants()).toContain("sm:grid-cols-2")
    expect(agentCardGridCardVariants({ state: "selected" })).toContain("bg-accent/35")
  })

  it("carries staggered entrance, keyed status pops and touch-sized controls", () => {
    const { container } = render(<AgentCardGrid agents={AGENTS} selectedId="atlas" onOpen={() => {}} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="agent-card-grid-status"]')?.className).toContain(
      "s02-check-pop",
    )
    expect(container.querySelector('[data-selected="true"]')?.className).toContain("s02-pop-in")
    expect(screen.getByRole("button", { name: "Open Atlas" }).className).toContain("min-h-11")
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain(
      "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
    )
    expect(container.querySelector('[data-status="running"]')?.className).toContain(
      "data-[status=running]:[&_[data-slot=progress-indicator]]:bg-rx-sky",
    )
  })
})

describe("AgentCardGridExample", () => {
  it("opens cards and advances progress", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open Beacon" }))
    expect(screen.getByText(/Open \/ beacon/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Advance Atlas" }))
    expect(screen.getByText(/final pass/)).toBeTruthy()
  })
})
