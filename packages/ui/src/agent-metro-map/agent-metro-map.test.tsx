import { cleanup, render } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { AgentMetroMap } from "./agent-metro-map"
import Example from "./examples/agent-metro-map"

afterEach(cleanup)

const LINES = [
  {
    agent: "Atlas",
    stations: [
      { label: "Kickoff", time: "00:00" },
      { label: "Plan", time: "00:04" },
      { label: "Ship", time: "00:09" },
    ],
  },
  {
    agent: "Scout",
    color: "var(--rx-sky)",
    stations: [
      { label: "Plan", time: "00:02" },
      { label: "Summarise", time: "00:07" },
    ],
  },
]

describe("AgentMetroMap", () => {
  it("renders lines, stations and interchange markers", () => {
    const { container } = render(<AgentMetroMap lines={LINES} title="Run routes" />)
    expect(container.textContent).toContain("Run routes")
    expect(container.textContent).toContain("Atlas")
    expect(container.textContent).toContain("Scout")
    expect(container.querySelectorAll("[data-interchange]")).toHaveLength(2)
    expect(container.textContent).toContain("1 INTERCHANGE")
  })

  it("draws the line once on mount and pops the stations in stagger", () => {
    const { container } = render(<AgentMetroMap lines={LINES} />)
    const line = container.querySelector('[data-slot="agent-metro-line"] line')
    expect(line?.getAttribute("pathLength")).toBe("1")
    expect(line?.getAttribute("stroke-dashoffset")).toBe("0")
    expect(line?.getAttribute("style")).toContain("stroke-dashoffset 600ms")

    const dots = [...container.querySelectorAll(".s02-pop-in")]
    expect(dots.length).toBeGreaterThanOrEqual(5)
    for (const dot of dots) {
      expect(dot.className).toContain("motion-reduce:animate-none")
      expect(Number.parseInt((dot as HTMLElement).style.animationDelay || "0", 10)).toBeLessThanOrEqual(300)
    }
  })

  it("parks the train under reduced motion and only loops when live", () => {
    const { container, rerender } = render(<AgentMetroMap lines={LINES} />)
    const train = () => container.querySelector<HTMLElement>('[data-slot="agent-metro-train"]')
    // The suite reports reduced motion: a static representative position.
    expect(train()?.querySelector<HTMLElement>("span")?.style.transform).toBe("translateX(38%)")

    rerender(<AgentMetroMap lines={LINES} live />)
    expect(train()?.getAttribute("data-live")).toBe("true")
  })

  it("keeps line identity in the telemetry hues", () => {
    const { container } = render(<AgentMetroMap lines={LINES} />)
    const lines = [...container.querySelectorAll<SVGLineElement>('[data-slot="agent-metro-line"] line')]
    expect(lines[0]?.getAttribute("stroke")).toBe("var(--brand)")
    expect(lines[1]?.getAttribute("stroke")).toBe("var(--rx-sky)")
  })
})

describe("AgentMetroMapExample", () => {
  it("renders the full map statically under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-living]")?.getAttribute("data-living")).toBe("static")
    expect(container.textContent).toContain("INTERCHANGE")
  })
})
