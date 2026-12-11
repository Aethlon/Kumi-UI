/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { KpiChart } from "./kpi-chart"
import Example from "./examples/kpi-chart"

const POINTS = [
  { label: "Mon", current: 1820, previous: 1640 },
  { label: "Tue", current: 2140, previous: 1790 },
  { label: "Wed", current: 2490, previous: 1920 },
]

const Story = () => <Example />

describe("KpiChart interactions", () => {
  it("scrubs with the keyboard, not hover alone", () => {
    const { container } = render(<KpiChart points={POINTS} />)
    const slider = screen.getByRole("slider", { name: /Completed runs scrubber/ })
    const root = container.querySelector('[data-slot="kpi-chart"]')
    expect(root?.getAttribute("data-active-index")).toBe("2")
    expect(slider.getAttribute("aria-valuenow")).toBe("2")
    expect(slider.getAttribute("aria-valuetext")).toBe("Wed: 2,490")

    fireEvent.keyDown(slider, { key: "ArrowLeft" })
    expect(root?.getAttribute("data-active-index")).toBe("1")
    expect(screen.getByText("2,140")).toBeTruthy()

    fireEvent.keyDown(slider, { key: "Home" })
    expect(root?.getAttribute("data-active-index")).toBe("0")
    fireEvent.keyDown(slider, { key: "End" })
    expect(root?.getAttribute("data-active-index")).toBe("2")

    fireEvent.pointerDown(slider, { clientX: 0 })
    expect(root?.getAttribute("data-active-index")).toBe("0")
  })

  it("draws the current line once on mount and pairs delta colour with a word", () => {
    const { container } = render(<KpiChart points={POINTS} delta="+12.4%" />)
    const root = container.querySelector('[data-slot="kpi-chart"]')
    expect(root?.getAttribute("data-mounted")).toBe("true")
    const paths = screen.getByRole("slider").querySelectorAll("path")
    expect(paths[1]?.getAttribute("stroke-dashoffset")).toBe("0")
    expect(paths[1]?.getAttribute("pathLength")).toBe("1")
    expect(root?.textContent).toContain("increased")
    expect(root?.textContent).toContain("+12.4%")
  })

  it("living example starts static under reduced motion and hands over on scrub", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("slider"))
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})

describe("kpi-chart", () => {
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
