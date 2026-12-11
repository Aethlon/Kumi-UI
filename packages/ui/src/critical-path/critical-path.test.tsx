/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CriticalPath } from "./critical-path"
import Example from "./examples/critical-path"

const Story = () => <Example />

describe("critical-path", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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

describe("CriticalPath states", () => {
  const lanes = [
    { agent: "Planner", spans: [{ label: "Plan run", start: 0, duration: 0.2, critical: true }] },
    { agent: "Coder", spans: [{ label: "Patch", start: 0.2, duration: 0.3 }] },
  ]

  it("prints the critical count and duration with a lane aria-label", () => {
    render(<CriticalPath lanes={lanes} duration="1m 24s" />)
    expect(screen.getByText(/CRITICAL PATH \/ 1m 24s/)).toBeTruthy()
    expect(screen.getByText(/2 AGENTS · 1 CRITICAL/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /Planner: Plan run/ })).toBeTruthy()
  })

  it("renders the empty state when there are no lanes", () => {
    render(<CriticalPath lanes={[]} />)
    expect(screen.getByText("No spans yet.")).toBeTruthy()
  })

  it("example hands over permanently on pointer interaction", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
