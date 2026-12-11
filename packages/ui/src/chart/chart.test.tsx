import { fireEvent, render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ChartContainer } from "./chart"
import Example from "./examples/chart"

const CONFIG = { runs: { label: "Runs", color: "var(--chart-1)" } } as const

describe("chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(container.querySelector('[data-slot="chart"]')).toBeTruthy()
  })

  it("chart container mounts with a stable data-chart id and min-width guard", () => {
    const { container } = render(
      <ChartContainer id="runs-demo" config={CONFIG} className="h-64 w-full">
        <div>chart body</div>
      </ChartContainer>,
    )
    const chart = container.querySelector('[data-slot="chart"]')
    expect(chart?.getAttribute("data-chart")).toBe("chart-runs-demo")
    expect(chart?.className).toContain("min-w-0")
  })

  it("living example hands over on first pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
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
})
