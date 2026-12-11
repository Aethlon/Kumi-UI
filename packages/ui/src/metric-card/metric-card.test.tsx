/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MetricCard } from "./metric-card"
import Example from "./examples/metric-card"

const Story = () => <Example />

describe("metric-card", () => {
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

  it("tones the delta badge by trend with the printed value kept", () => {
    const { container } = render(<MetricCard label="Uptime" value="98.9%" delta="-0.2%" trend="down" />)
    const badge = container.querySelector("[data-trend='down']")
    expect(badge?.textContent).toContain("-0.2%")
    expect(badge?.className).toContain("text-rx-rose")
  })

  it("shows a breathing LIVE badge when live", () => {
    render(<MetricCard label="Uptime" value="99.2%" live />)
    const live = screen.getByText("LIVE")
    expect(live.querySelector(".s02-breathe")).toBeTruthy()
  })

  it("living example autoplays and hands over on interaction", () => {
    const { container } = render(<Story />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByText("99.2%")).toBeTruthy()
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
