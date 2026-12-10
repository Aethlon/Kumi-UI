import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/agent-branches"

describe("AgentBranches", () => {
  it("renders the canonical example with a fork/join graph", () => {
    render(<Example />)
    expect(screen.getByRole("img", { name: /Execution branches fork\/join graph/ })).toBeTruthy()
    expect(screen.getByText("Lead holding")).toBeTruthy()
  })

  it("selects a node on click and re-pops the detail panel", () => {
    const { container } = render(<Example />)
    const node = screen.getByRole("button", { name: /Orchestrator: Plan DAG/ })
    fireEvent.click(node)

    expect(node.getAttribute("aria-pressed")).toBe("true")
    const detail = container.querySelector('[data-node="n1"]:not(g)')
    expect(detail?.className).toContain("s02-pop-in")
    expect(detail?.textContent).toContain("Partitioned checkout audit into parallel lanes")
  })

  it("selects a node with the keyboard", () => {
    render(<Example />)
    const node = screen.getByRole("button", { name: /Researcher: Scan spans/ })
    node.focus()
    fireEvent.keyDown(node, { key: "Enter" })
    expect(node.getAttribute("aria-pressed")).toBe("true")
  })

  it("gives each node a 44px hit area and an eased selection tween", () => {
    const { container } = render(<Example />)
    const node = container.querySelector("[data-node] g, g[data-node]") ?? container.querySelector("g[data-node]")
    expect(node).toBeTruthy()
    const hit = node?.querySelector('circle[r="22"]')
    expect(hit).toBeTruthy()
    const circles = node?.querySelectorAll("circle")
    const last = circles?.[circles.length - 1]
    expect(last?.getAttribute("class")).toContain("ease-[var(--ease-snappy)]")
  })

  it("staggers the lane entrance once on mount", () => {
    const { container } = render(<Example />)
    const lanes = container.querySelectorAll("g[data-lane]")
    expect(lanes.length).toBe(3)
    expect(lanes[0].getAttribute("class")).toContain("s02-reveal")
    expect((lanes[1] as SVGGElement).style.animationDelay).toBe("90ms")
    expect((lanes[2] as SVGGElement).style.animationDelay).toBe("180ms")
  })

  it("marks the run as replaying", () => {
    render(<Example />)
    const replay = screen.getByRole("button", { name: "Replay branch execution" })
    expect(replay.getAttribute("data-replaying")).toBeNull()
    fireEvent.click(replay)
    expect(replay.getAttribute("data-replaying")).toBe("true")
  })

  it("keeps the living preview static under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
  })
})
