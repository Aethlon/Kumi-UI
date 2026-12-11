/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/sparkline"
import { Sparkline } from "./sparkline"

const Story = () => <Example />

describe("sparkline", () => {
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

  it("exposes trend and point count as state", () => {
    const rising = render(<Sparkline data={[2, 5, 9]} label="Rising trend" />)
    const svg = rising.container.querySelector('[data-slot="sparkline"]')
    expect(svg?.getAttribute("data-trend")).toBe("up")
    expect(svg?.getAttribute("data-points")).toBe("3")
    expect(svg?.getAttribute("aria-label")).toBe("Rising trend")
    rising.unmount()
    const falling = render(<Sparkline data={[9, 5, 2]} />)
    expect(falling.container.querySelector('[data-slot="sparkline"]')?.getAttribute("data-trend")).toBe("down")
    falling.unmount()
    const flat = render(<Sparkline data={[4, 4]} />)
    expect(flat.container.querySelector('[data-slot="sparkline"]')?.getAttribute("data-trend")).toBe("flat")
  })

  it("renders the living example with a printed latest reading", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(container.textContent).toContain("Rising")
    expect(container.textContent).toContain("latest 14")
  })
})
