import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentGraph, type AgentGraphEdge, type AgentGraphNode } from "./agent-graph"
import Example from "./examples/agent-graph"

const NODES: AgentGraphNode[] = [
  { id: "lead", label: "Orchestrator", kind: "agent", status: "running", calls: 12, detail: "Coordinating" },
  { id: "qa", label: "Verifier", kind: "agent", status: "attention", calls: 5, detail: "Awaiting gate" },
  { id: "git", label: "git.diff", kind: "tool", status: "done", calls: 8 },
]

const EDGES: AgentGraphEdge[] = [
  { from: "lead", to: "qa", active: true },
  { from: "lead", to: "git" },
]

describe("agent-graph", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("draws edges once and staggers node entrances", () => {
    const { container } = render(<AgentGraph nodes={NODES} edges={EDGES} />)
    const mesh = container.querySelector('svg[viewBox="0 0 500 260"]')
    const paths = mesh?.querySelectorAll("path") ?? []
    expect(paths.length).toBe(EDGES.length)
    expect(paths[0].getAttribute("pathLength")).toBe("1")
    expect((paths[0] as SVGPathElement).style.strokeDashoffset).toBe("0")
    expect(paths[0].getAttribute("class")).toContain("transition-[stroke-dashoffset]")
    expect(container.querySelectorAll("svg .s02-pop-in").length).toBe(NODES.length)
  })

  it("selects a node from the legend and replays the detail tween", () => {
    const { container } = render(<AgentGraph nodes={NODES} edges={EDGES} />)
    const firstDetail = container.querySelector('[data-slot="agent-graph-detail"]')
    fireEvent.click(screen.getByRole("button", { name: "Verifier" }))
    expect(screen.getByText(/Awaiting gate/)).toBeTruthy()
    const secondDetail = container.querySelector('[data-slot="agent-graph-detail"]')
    expect(secondDetail).not.toBe(firstDetail)
    expect(secondDetail?.className).toContain("s02-pop-in")
  })

  it("keeps legend targets touch-sized with press feedback", () => {
    render(<AgentGraph nodes={NODES} edges={EDGES} />)
    const legend = screen.getByRole("button", { name: "Orchestrator" })
    expect(legend.getAttribute("aria-pressed")).toBe("true")
    expect(legend.className).toContain("max-sm:min-h-11")
    expect(legend.className).toContain("active:scale-[0.97]")
  })

  it("parks the live edge pulse under reduced motion", () => {
    const { container } = render(<AgentGraph nodes={NODES} edges={EDGES} />)
    // tests/setup.ts reports prefers-reduced-motion: reduce.
    expect(container.querySelector("animateMotion")).toBeNull()
  })
})
