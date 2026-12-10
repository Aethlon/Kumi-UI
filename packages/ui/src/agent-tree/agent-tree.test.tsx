import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentTree } from "./agent-tree"

const NODES = [
  {
    id: "orchestrator",
    name: "Orchestrator",
    role: "Plans the run",
    status: "running" as const,
    cost: "$0.18",
    children: [
      {
        id: "explorer",
        name: "Explorer",
        status: "complete" as const,
        cost: "$0.07",
        children: [
          { id: "search", name: "Search", status: "complete" as const, cost: "$0.02" },
        ],
      },
    ],
  },
]

describe("agent-tree", () => {
  it("renders the tree, its agents and its counters", () => {
    const { container } = render(<AgentTree nodes={NODES} />)
    expect(container.querySelector('[data-slot="agent-tree"]')).toBeTruthy()
    expect(screen.getByText("Orchestrator")).toBeTruthy()
    expect(screen.getByText("Explorer")).toBeTruthy()
    expect(screen.getByText("3 agents")).toBeTruthy()
    expect(screen.getByText("1 running")).toBeTruthy()
  })

  it("collapses and expands a branch through an animated reveal state", () => {
    const { container } = render(<AgentTree nodes={NODES} />)
    const wrapper = container.querySelector('[data-slot="agent-tree-children"]')
    expect(wrapper).toBeTruthy()
    expect(wrapper!.getAttribute("data-state")).toBe("open")
    expect(wrapper!.className).toContain("[grid-template-rows:1fr]")
    expect(wrapper!.hasAttribute("inert")).toBe(false)

    fireEvent.click(screen.getByRole("button", { name: "Collapse Orchestrator" }))

    const collapsed = container.querySelector('[data-slot="agent-tree-children"]')
    expect(collapsed!.getAttribute("data-state")).toBe("closed")
    expect(collapsed!.className).toContain("[grid-template-rows:0fr]")
    expect(collapsed!.className).toContain("transition-[grid-template-rows,opacity]")
    expect(collapsed!.hasAttribute("inert")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: "Expand Orchestrator" }))
    expect(
      container.querySelector('[data-slot="agent-tree-children"]')!.getAttribute("data-state"),
    ).toBe("open")
  })

  it("ties the node card state to the agent status", () => {
    const { container, rerender } = render(<AgentTree nodes={NODES} />)
    const card = () => container.querySelector('[data-state="running"]')
    expect(card()).toBeTruthy()

    rerender(
      <AgentTree
        nodes={[{ ...NODES[0], status: "error" }]}
      />,
    )
    expect(container.querySelector('[data-state="failed"]')).toBeTruthy()
  })
})
