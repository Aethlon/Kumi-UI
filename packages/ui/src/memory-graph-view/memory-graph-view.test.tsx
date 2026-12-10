import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { MemoryGraphView } from "./memory-graph-view"
import Example from "./examples/memory-graph-view"

const NODES = [
  { id: "a", label: "Alpha", kind: "entity" as const, connections: 3, detail: "Alpha detail." },
  { id: "b", label: "Beta", kind: "concept" as const, connections: 1 },
]
const EDGES = [{ from: "a", to: "b" }]

describe("MemoryGraphView", () => {
  it("prints node/link counts and kind tallies in dot-matrix", () => {
    render(<MemoryGraphView nodes={NODES} edges={EDGES} />)
    expect(screen.getByText(/2 NODES · 1 LINKS/)).toBeTruthy()
    expect(screen.getByText(/ENTITY 1 · CONCEPT 1/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /Memory graph with 2 nodes/ })).toBeTruthy()
  })

  it("selecting a node from the list button shows its detail and neighbours", () => {
    const onNodeSelect = vi.fn()
    render(<MemoryGraphView nodes={NODES} edges={EDGES} onNodeSelect={onNodeSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Beta/ }))
    expect(onNodeSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "b" }))
    expect(screen.getByText(/SELECTED BETA \/ 1 LINKS/)).toBeTruthy()
    expect(screen.getAllByText("Alpha").length).toBeGreaterThan(0) // neighbour readout
  })

  it("example reports the selected node", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Matte surfaces/ }))
    expect(screen.getByText(/SELECTED NODE \/ MATTE/)).toBeTruthy()
  })
})
