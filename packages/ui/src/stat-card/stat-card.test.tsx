/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/stat-card"
import { StatCard } from "./stat-card"

const Story = () => <Example />

describe("stat-card", () => {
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

  it("renders tweening spark bars and a trend-tagged delta pill", () => {
    const { container } = render(
      <StatCard label="Throughput" value="1,284" delta="+14.2%" trend="up" points={[4, 8, 6, 12]} />,
    )
    const bars = container.querySelectorAll('[data-slot="stat-card"] span[style]')
    expect(bars.length).toBeGreaterThanOrEqual(4)
    for (const bar of bars) {
      expect(bar.className).toContain("transition-[height,opacity]")
    }
    const pill = container.querySelector("[data-trend]")
    expect(pill?.getAttribute("data-trend")).toBe("up")
    expect(pill?.textContent).toContain("+14.2%")
  })

  it("gives linked cards a press state and focus ring", () => {
    const { container } = render(
      <StatCard label="Throughput" value="9" href="#throughput" />,
    )
    const link = container.querySelector('a[data-slot="stat-card"]')
    expect(link?.getAttribute("href")).toBe("#throughput")
    expect(link?.className).toContain("active:scale-[0.98]")
    expect(link?.className).toContain("focus-visible:ring-3")
  })

  it("renders the living example with a printed stage word", () => {
    const { container } = render(<Story />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(container.textContent).toContain("Rising")
    expect(container.textContent).toContain("1,284")
  })
})
