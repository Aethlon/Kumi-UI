/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TraceWaterfall } from "./trace-waterfall"
import Example from "./examples/trace-waterfall"

const SPANS = [
  { label: "Retrieve context", start: 0, duration: 28, cost: "0.4S" },
  { label: "Planner", start: 18, duration: 34, depth: 1, cost: "0.9S" },
  { label: "Tool: relay_status", start: 32, duration: 22, depth: 2, cost: "$0.01" },
]

const Story = () => <Example />

describe("trace-waterfall", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("selects a span and updates the detail line", () => {
    render(<TraceWaterfall spans={SPANS} />)
    expect(screen.getByText(/START 0%/)).toBeTruthy()
    expect(screen.getByText(/DUR 28%/)).toBeTruthy()
    expect(screen.getByText(/DEPTH L0/)).toBeTruthy()
    const planner = screen.getByRole("button", { name: /Planner/ })
    expect(planner.getAttribute("aria-pressed")).toBe("false")
    expect(planner.className).toContain("min-h-11")
    fireEvent.click(planner)
    expect(planner.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText(/START 18%/)).toBeTruthy()
    expect(screen.getByText(/DUR 34%/)).toBeTruthy()
    expect(screen.getByText(/DEPTH L1/)).toBeTruthy()
  })

  it("positions bars by start offset", () => {
    const { container } = render(<TraceWaterfall spans={SPANS} />)
    const bars = container.querySelectorAll("span.absolute")
    const plannerBar = Array.from(bars).find((bar) =>
      (bar as HTMLElement).style.left.includes("18%"),
    )
    expect(plannerBar).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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
})
