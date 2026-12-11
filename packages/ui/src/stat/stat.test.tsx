/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/stat"
import { Stat } from "./stat"

const Story = () => <Example />

describe("stat", () => {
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

  it("prints the trend direction alongside the delta and marks live roots", () => {
    const { container } = render(
      <Stat label="Latency" value={42} suffix="ms" delta="-3ms" trend="down" live />,
    )
    const root = container.querySelector('[data-slot="stat"]')
    expect(root?.getAttribute("data-trend")).toBe("down")
    expect(root?.getAttribute("data-live")).toBe("true")
    const delta = container.querySelector('[data-slot="stat-delta"]')
    expect(delta?.getAttribute("data-trend")).toBe("down")
    expect(delta?.textContent).toContain("decreased")
    expect(delta?.textContent).toContain("-3ms")
  })

  it("renders the living example with a trend delta", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(container.textContent).toContain("Uptime")
    expect(container.querySelector('[data-slot="stat-delta"]')).toBeTruthy()
  })
})
