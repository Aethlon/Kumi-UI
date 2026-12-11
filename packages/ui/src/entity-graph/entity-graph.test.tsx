import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { EntityGraph } from "./entity-graph"
import type { EntityGraphEdge, EntityGraphNode } from "./entity-graph.types"
import Example from "./examples/entity-graph"

const NODES: EntityGraphNode[] = [
  { id: "a", label: "Atlas", type: "product", mentions: 10 },
  { id: "b", label: "Kumi", type: "organization" },
  { id: "c", label: "Berlin", type: "place" },
]

const EDGES: EntityGraphEdge[] = [
  { source: "a", target: "b", label: "built by" },
  { source: "b", target: "c", label: "based in" },
]

describe("EntityGraph", () => {
  it("renders nodes, counts and an img summary", () => {
    const { container } = render(<EntityGraph nodes={NODES} edges={EDGES} />)
    expect(container.querySelector('[data-slot="entity-graph"]')).toBeTruthy()
    expect(screen.getByText(/3 NODES · 2 EDGES/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /3 entities and 2 relations/ })).toBeTruthy()
    expect(screen.getAllByText("Atlas").length).toBeGreaterThan(0)
  })

  it("highlights neighbors in the readout on node focus", () => {
    render(<EntityGraph nodes={NODES} edges={EDGES} />)
    fireEvent.focus(screen.getByRole("button", { name: /Entity Atlas/ }))
    expect(screen.getByText(/Connected to Kumi/)).toBeTruthy()
    expect(screen.getByText(/1 LINKS/)).toBeTruthy()
  })

  it("calls onSelectNode on click and Enter", () => {
    const onSelectNode = vi.fn()
    render(<EntityGraph nodes={NODES} edges={EDGES} onSelectNode={onSelectNode} />)
    const node = screen.getByRole("button", { name: /Entity Berlin/ })
    fireEvent.click(node)
    fireEvent.keyDown(node, { key: "Enter" })
    expect(onSelectNode).toHaveBeenCalledTimes(2)
    expect(onSelectNode.mock.calls[0][0].id).toBe("c")
  })

  it("shows the empty label with no nodes", () => {
    render(<EntityGraph nodes={[]} />)
    expect(screen.getByText("No entities to plot yet.")).toBeTruthy()
  })

  it("example renders with a pre-selected node readout", () => {
    render(<Example />)
    expect(screen.getByText(/Connected to/)).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
