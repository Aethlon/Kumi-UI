/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenUsageChart } from "./token-usage-chart"
import Example from "./examples/token-usage-chart"

const Story = () => <Example />

describe("token-usage-chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders the printed total and an empty state", () => {
    const { rerender } = render(
      <TokenUsageChart
        data={[
          { label: "MON", tokens: 48200 },
          { label: "TUE", tokens: 61900 },
        ]}
      />,
    )
    expect(screen.getByText("110.1K TOTAL")).toBeTruthy()
    rerender(<TokenUsageChart data={[]} />)
    expect(screen.getByText("No token usage yet.")).toBeTruthy()
    expect(screen.getByText("0.0K TOTAL")).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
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
