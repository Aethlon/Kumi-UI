import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentLanes, type AgentLane } from "./agent-lanes"
import Example from "./examples/agent-lanes"

const LANES: AgentLane[] = [
  {
    name: "Coder",
    role: "Implementation",
    events: [
      { start: 0.1, duration: 0.3, label: "Apply patch", status: "done" },
      { start: 0.5, duration: 0.4, label: "Run tests", status: "running" },
    ],
  },
  {
    name: "Reviewer",
    role: "Checks the diff",
    events: [{ start: 0.2, duration: 0.2, label: "Queue review", status: "pending" }],
  },
]

describe("agent-lanes", () => {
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

  it("sweeps segments in from the left with a bounded stagger", () => {
    const { container } = render(<AgentLanes agents={LANES} />)
    const grown = container.querySelectorAll("[data-grown]")
    expect(grown.length).toBe(3)
    const second = grown[1] as HTMLElement
    expect(second.style.transform).toBe("scaleX(1)")
    expect(second.className).toContain("transition-transform")
    expect(Number.parseFloat(second.style.transitionDelay)).toBeLessThanOrEqual(300)
  })

  it("inspects a segment with a replayed detail tween", () => {
    const { container } = render(<AgentLanes agents={LANES} />)
    const firstDetail = container.querySelector('[data-slot="agent-lanes-detail"]')
    const target = screen.getByRole("button", { name: "Apply patch (done)" })
    fireEvent.click(target)
    expect(target.getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector('[data-slot="agent-lanes-detail"]')).not.toBe(firstDetail)
    expect(screen.getAllByText(/Apply patch/).length).toBeGreaterThan(0)
    expect(screen.getByText(/START 10% · SPAN 30%/)).toBeTruthy()
  })

  it("keeps segment targets 44px tall on touch and scrolls internally", () => {
    const { container } = render(<AgentLanes agents={LANES} />)
    const target = screen.getByRole("button", { name: "Apply patch (done)" })
    expect(target.className).toContain("max-sm:inset-y-0")
    expect(container.querySelector(".overflow-x-auto")?.className).toContain("overscroll-x-contain")
  })
})
