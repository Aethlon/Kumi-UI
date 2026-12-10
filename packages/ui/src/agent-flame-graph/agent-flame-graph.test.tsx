import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentFlameGraph } from "./agent-flame-graph"
import Example from "./examples/agent-flame-graph"

const ROWS = [
  { label: "Orchestrator", start: 0, duration: 1, depth: 0, tokens: 8_210, cost: 0.21 },
  { label: "Researcher", start: 0.02, duration: 0.34, depth: 1, tokens: 12_480, cost: 0.18 },
  { label: "Coder", start: 0.38, duration: 0.42, depth: 1, tokens: 18_930, cost: 0.34 },
]

describe("agent-flame-graph", () => {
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

  it("grows bars from zero to their final width once mounted", () => {
    const { container } = render(
      <AgentFlameGraph rows={ROWS} totalDurationMs={186_000} totalTokens={48_210} totalCost={0.93} />,
    )
    const bars = container.querySelectorAll("[data-grown]")
    expect(bars.length).toBe(ROWS.length)
    const second = bars[1] as HTMLElement
    expect(second.style.width).toBe("34%")
    expect(second.className).toContain("transition-[width,left,opacity]")
    expect(Number.parseFloat(second.style.transitionDelay)).toBeLessThanOrEqual(300)
  })

  it("switches metrics with animated header totals", () => {
    render(<AgentFlameGraph rows={ROWS} totalDurationMs={186_000} totalTokens={48_210} totalCost={0.93} />)
    expect(screen.getAllByText("3m 06s").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Tokens" }))
    expect(screen.getByText("48.2k TOKENS")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Tokens" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Cost" }))
    expect(screen.getByText("$0.93 TOTAL")).toBeTruthy()
  })

  it("stages the row list entrance", () => {
    const { container } = render(<AgentFlameGraph rows={ROWS} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
  })
})
