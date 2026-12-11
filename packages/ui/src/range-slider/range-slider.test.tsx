/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { RangeSlider } from "./range-slider"
import Example from "./examples/range-slider"

afterEach(cleanup)

const Story = () => <Example />

describe("range-slider", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("announces the range, widens thumb hit areas, and re-renders new values", () => {
    const { container, rerender } = render(
      <RangeSlider label="Throttle window" defaultValue={[20, 80]} />,
    )
    const root = container.querySelector('[data-slot="range-slider"]')
    expect(root?.getAttribute("data-range")).toBe("20-80")
    expect(screen.getByText("20 — 80")).toBeTruthy()
    expect(screen.getByText("20 — 80").parentElement?.className).toContain("s02-list-in")
    const slider = container.querySelector('[data-slot="slider"]')
    expect(slider?.className).toContain("[&_[data-slot=slider-thumb]]:after:-inset-4")
    expect(slider?.className).toContain("pointer-coarse:min-h-11")

    rerender(<RangeSlider label="Throttle window" value={[35, 65]} />)
    expect(root?.getAttribute("data-range")).toBe("35-65")
    expect(screen.getByText("35 — 65")).toBeTruthy()
  })

  it("marks the slider disabled when disabled", () => {
    const { container } = render(<RangeSlider label="Throttle window" disabled />)
    const slider = container.querySelector('[data-slot="slider"]')
    expect(slider?.hasAttribute("data-disabled")).toBe(true)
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
