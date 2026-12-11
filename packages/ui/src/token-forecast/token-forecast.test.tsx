/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TokenForecast } from "./token-forecast"
import Example from "./examples/token-forecast"

const Story = () => <Example />

describe("token-forecast", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("renders pace, legend words and the next forecast value", () => {
    render(
      <TokenForecast
        history={[
          { label: "W47", value: 69_400 },
          { label: "W48", value: 74_600 },
        ]}
        forecast={[{ label: "W49", low: 68_000, mid: 79_000, high: 92_000 }]}
      />,
    )
    expect(screen.getByText(/AT THIS PACE: 72K\/WEEK/)).toBeTruthy()
    expect(screen.getByText("Usage")).toBeTruthy()
    expect(screen.getByText("Forecast")).toBeTruthy()
    expect(screen.getByText("Range")).toBeTruthy()
    expect(screen.getByText(/NEXT 79K/)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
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
