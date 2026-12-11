/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LatencyRange } from "./latency-range"
import Example from "./examples/latency-range"

const BUCKETS = [
  { hour: "04:00", p50: 210, p95: 540 },
  { hour: "07:00", p50: 340, p95: 1020 },
  { hour: "10:00", p50: 205, p95: 510 },
]

const Story = () => <Example />

describe("latency-range", () => {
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

describe("LatencyRange interactions", () => {
  it("names over-target buckets in words, not hatch alone", () => {
    render(<LatencyRange buckets={BUCKETS} targetP95={850} />)
    expect(screen.getByRole("button", { name: /07:00.*over target 850ms/i })).toBeTruthy()
    expect(screen.queryByRole("button", { name: /10:00.*over target/i })).toBeNull()
  })

  it("focusing a bucket moves the telemetry readout and reports it", () => {
    const onActiveChange = vi.fn()
    render(<LatencyRange buckets={BUCKETS} targetP95={850} onActiveChange={onActiveChange} />)
    fireEvent.focus(screen.getByRole("button", { name: /04:00/i }))
    expect(screen.getByText("540ms")).toBeTruthy()
    expect(onActiveChange).toHaveBeenCalledWith(0, expect.objectContaining({ hour: "04:00" }))
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText(/ACTIVE BUCKET \/ 10:00/i)).toBeTruthy()
  })
})
