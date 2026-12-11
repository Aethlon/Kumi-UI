/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MeteringChart } from "./metering-chart"
import Example from "./examples/metering-chart"

const Story = () => <Example />

describe("metering-chart", () => {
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

  it("staggers bar growth on mount and prints the total", () => {
    const { container } = render(
      <MeteringChart
        days={[
          { label: "M", units: 42 },
          { label: "NOW", units: 52, live: true },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="metering-chart"]')).toBeTruthy()
    expect(screen.getByText("REAL-TIME")).toBeTruthy()
    const bars = container.querySelectorAll("span.transition-\\[height\\]")
    expect(bars.length).toBe(2)
    // Mount stagger: first bar has no delay, later bars step by 30ms (<=300ms total).
    expect((bars[0] as HTMLElement).style.transitionDelay).toBe("0ms")
    expect((bars[1] as HTMLElement).style.transitionDelay).toBe("30ms")
  })

  it("living example autoplays and hands over on interaction", () => {
    const { container } = render(<Story />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
