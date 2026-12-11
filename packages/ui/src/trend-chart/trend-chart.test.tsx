/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TrendChart } from "./trend-chart"
import Example from "./examples/trend-chart"

const Story = () => <Example />

describe("trend-chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("prints every point for assistive tech and the last value visibly", () => {
    const { container } = render(
      <TrendChart
        title="Weekly active relays"
        data={[
          { label: "MON", value: 118 },
          { label: "SUN", value: 161 },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="trend-chart"]')).toBeTruthy()
    const summary = container.querySelector(".sr-only")
    expect(summary?.textContent).toContain("MON: 118")
    expect(summary?.textContent).toContain("SUN: 161")
    expect(container.textContent).toContain("LAST 161")
  })

  it("renders an empty state with no data", () => {
    render(<TrendChart data={[]} />)
    expect(document.body.textContent).toContain("No data to chart yet.")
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
