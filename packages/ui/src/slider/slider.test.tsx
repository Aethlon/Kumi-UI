/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Slider } from "./slider"
import Example from "./examples/slider"

const Story = () => <Example />

describe("slider", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders the living example with an autoplay state", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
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

describe("Slider interaction state", () => {
  it("tweens the indicator with ease-snappy and gives the thumb a 44px hit area", () => {
    const { container } = render(<Slider aria-label="Throttle" value={[40]} min={0} max={100} />)
    const thumbInput = container.querySelector('[data-slot="slider-thumb"] input') as HTMLInputElement
    expect(thumbInput.getAttribute("aria-valuenow")).toBe("40")
    const indicator = container.querySelector('[data-slot="slider-range"]') as HTMLElement
    expect(indicator.className).toContain("ease-[var(--ease-snappy)]")
    expect(indicator.className).not.toContain("ease-spring")
    const thumb = container.querySelector('[data-slot="slider-thumb"]') as HTMLElement
    expect(thumb.className).toContain("after:-inset-4")
    expect(thumb.className).toContain("touch-none")
    expect(thumb.className).toContain("focus-visible:ring-3")
    const control = container.querySelector('[data-slot="slider"]') as HTMLElement
    expect(control.className).toContain("data-horizontal:w-full")
  })
})
