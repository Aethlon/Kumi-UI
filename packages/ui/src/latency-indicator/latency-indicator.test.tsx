/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LatencyIndicator } from "./latency-indicator"
import Example from "./examples/latency-indicator"

const Story = () => <Example />

describe("latency-indicator", () => {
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

describe("LatencyIndicator states", () => {
  it("prints the elevated word beside the amber p95", () => {
    const { container } = render(<LatencyIndicator p50={100} p95={640} series={[100, 640]} />)
    expect(screen.getByText(/p95 elevated/i)).toBeTruthy()
    expect(container.querySelector('[data-slot="latency-indicator"]')?.getAttribute("data-status")).toBe("elevated")
  })

  it("prints the within-range word when p95 is calm", () => {
    const { container } = render(<LatencyIndicator p50={180} p95={310} series={[180, 310]} />)
    expect(screen.getByText(/p95 within range/i)).toBeTruthy()
    expect(container.querySelector('[data-slot="latency-indicator"]')?.getAttribute("data-status")).toBe("within-range")
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/SAMPLE 1 OF 3/i)).toBeTruthy()
  })
})
