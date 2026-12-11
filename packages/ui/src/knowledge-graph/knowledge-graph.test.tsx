import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import "@testing-library/jest-dom/vitest"

import { KnowledgeGraph } from "./knowledge-graph"
import type { KnowledgeEdge, KnowledgeNode } from "./knowledge-graph.types"
import Example from "./examples/knowledge-graph"

const NODES: KnowledgeNode[] = [
  { id: "a", label: "Atlas", kind: "product" },
  { id: "b", label: "Kumi", kind: "org" },
  { id: "c", label: "Berlin", kind: "place" },
]

const EDGES: KnowledgeEdge[] = [
  { source: "a", target: "b", label: "built by" },
  { source: "a", target: "c", label: "hosted in" },
]

describe("KnowledgeGraph", () => {
  it("renders legend kinds and an img summary", () => {
    render(<KnowledgeGraph nodes={NODES} edges={EDGES} />)
    expect(screen.getByText(/3 NODES · 2 RELATIONS/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /labeled relations across 3 kinds/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: "product" })).toBeTruthy()
  })

  it("spells out relations in the readout on node focus", () => {
    render(<KnowledgeGraph nodes={NODES} edges={EDGES} />)
    fireEvent.focus(screen.getByRole("button", { name: /Node Atlas/ }))
    expect(screen.getByText(/Atlas built by Kumi/)).toBeTruthy()
    expect(screen.getByText(/Atlas hosted in Berlin/)).toBeTruthy()
  })

  it("isolates a kind when its legend chip is pressed", () => {
    const { container } = render(<KnowledgeGraph nodes={NODES} edges={EDGES} />)
    fireEvent.click(screen.getByRole("button", { name: "place" }))
    const berlin = [...container.querySelectorAll("g")].find((g) =>
      g.textContent?.includes("Berlin"),
    )
    expect(berlin?.getAttribute("opacity")).toBe("1")
    fireEvent.click(screen.getByRole("button", { name: "All kinds" }))
    expect(screen.getAllByText("Atlas").length).toBeGreaterThan(0)
  })

  it("calls onSelectNode on Enter", () => {
    const onSelectNode = vi.fn()
    render(<KnowledgeGraph nodes={NODES} edges={EDGES} onSelectNode={onSelectNode} />)
    fireEvent.keyDown(screen.getByRole("button", { name: /Node Kumi/ }), { key: "Enter" })
    expect(onSelectNode).toHaveBeenCalledTimes(1)
  })

  it("example renders with a pre-selected node", () => {
    render(<Example />)
    expect(screen.getByText(/Atlas Agent built by Kumi Studio/)).toBeTruthy()
  })

  it("marks the kind filter and active node on the root", () => {
    const { container } = render(<KnowledgeGraph nodes={NODES} edges={EDGES} />)
    fireEvent.click(screen.getByRole("button", { name: "place" }))
    const root = container.querySelector('[data-slot="knowledge-graph"]')
    expect(root?.getAttribute("data-kind-filter")).toBe("place")
    fireEvent.focus(screen.getByRole("button", { name: /Node Berlin/ }))
    expect(root?.getAttribute("data-active-node")).toBe("c")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
