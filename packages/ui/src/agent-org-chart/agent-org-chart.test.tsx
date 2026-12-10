import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentOrgChart } from "./agent-org-chart"
import Example from "./examples/agent-org-chart"

afterEach(cleanup)

const NODES = [
  { id: "maya", name: "Maya Chen", kind: "person" as const },
  { id: "atlas", name: "Atlas", kind: "agent" as const, reportsTo: "maya" },
  { id: "scout", name: "Scout", kind: "agent" as const, reportsTo: "atlas" },
]

describe("AgentOrgChart", () => {
  it("renders the tree and the escalation banner", () => {
    render(
      <AgentOrgChart
        nodes={NODES}
        escalation={{ from: "scout", to: "maya", reason: "Retried the same failure" }}
      />,
    )
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("Atlas")).toBeTruthy()
    expect(screen.getByText("Scout")).toBeTruthy()
    expect(screen.getByText(/Retried the same failure/)).toBeTruthy()
    expect(document.querySelector('[data-slot="agent-org-escalation"]')?.className).toContain(
      "motion-reduce:animate-none",
    )
  })

  it("selects a node with a pressable, focus-visible button", () => {
    const { container } = render(<AgentOrgChart nodes={NODES} />)
    const buttons = [...container.querySelectorAll<HTMLButtonElement>("button[data-node-id]")]
    expect(buttons[0]?.getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(buttons[1] as HTMLButtonElement)
    expect(buttons[1]?.getAttribute("aria-pressed")).toBe("true")
    expect(buttons[0]?.getAttribute("aria-pressed")).toBe("false")

    expect(buttons[1]?.className).toContain("active:scale-[0.98]")
    expect(buttons[1]?.className).toContain("focus-visible:ring-3")
    expect(buttons[1]?.className).toContain("motion-reduce:transition-none")
  })

  it("staggers the node reveal once on mount, capped at 300ms", () => {
    const { container } = render(<AgentOrgChart nodes={NODES} />)
    const buttons = [...container.querySelectorAll<HTMLButtonElement>("button[data-node-id]")]
    for (const button of buttons) {
      expect(button.className).toContain("s02-pop-in")
      expect(button.className).toContain("motion-reduce:animate-none")
      const delay = Number.parseInt(button.style.animationDelay || "0", 10)
      expect(delay).toBeGreaterThanOrEqual(0)
      expect(delay).toBeLessThanOrEqual(300)
    }
    // Deeper nodes start later than their parent.
    expect(buttons[2]?.style.animationDelay).not.toBe(buttons[0]?.style.animationDelay)
  })

  it("scrolls its wide tree internally instead of the page", () => {
    const { container } = render(<AgentOrgChart nodes={NODES} />)
    const scroller = container.querySelector(".overflow-x-auto")
    expect(scroller?.className).toContain("overscroll-x-contain")
  })
})

describe("AgentOrgChartExample", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    expect(container.querySelectorAll("button[data-node-id]").length).toBeGreaterThan(0)
  })
})
