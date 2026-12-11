import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import "@testing-library/jest-dom/vitest"

import { SignalChart } from "./signal-chart"
import Example from "./examples/signal-chart"

const DATA = [
  { label: "08:00", value: 0.62 },
  { label: "10:00", value: 0.74 },
  { label: "12:00", value: 0.66 },
]

describe("SignalChart", () => {
  it("renders threshold, counts and an img summary", () => {
    render(<SignalChart data={DATA} threshold={0.7} unit="score" />)
    expect(screen.getByText(/1 ABOVE/)).toBeTruthy()
    expect(screen.getByText(/THRESHOLD 0\.70 SCORE/)).toBeTruthy()
    expect(screen.getByRole("img", { name: /1 above it/ })).toBeTruthy()
  })

  it("reads ABOVE in the readout when an above point is focused", () => {
    render(<SignalChart data={DATA} threshold={0.7} />)
    fireEvent.focus(screen.getByRole("button", { name: /10:00: 0\.74, above threshold/ }))
    expect(screen.getByText(/Above threshold/)).toBeTruthy()
  })

  it("reads BELOW for a below point", () => {
    render(<SignalChart data={DATA} threshold={0.7} />)
    fireEvent.focus(screen.getByRole("button", { name: /08:00: 0\.62, below threshold/ }))
    expect(screen.getByText(/Below threshold/)).toBeTruthy()
  })

  it("shows the empty label with no data", () => {
    render(<SignalChart data={[]} threshold={0.5} />)
    expect(screen.getByText("No data to plot yet.")).toBeTruthy()
  })

  it("draws the line once on mount with a 300ms dashoffset tween", () => {
    const { container } = render(<SignalChart data={DATA} threshold={0.7} />)
    const path = container.querySelector("path")
    expect(path?.getAttribute("pathLength")).toBe("1")
    expect((path as SVGPathElement).style.strokeDashoffset).toBe("0")
    expect(
      container.querySelector('[data-slot="signal-chart"]')?.getAttribute("data-mounted"),
    ).toBe("true")
  })

  it("points carry a visible focus treatment", () => {
    const { container } = render(<SignalChart data={DATA} threshold={0.7} />)
    const hit = screen.getByRole("button", { name: /10:00: 0\.74, above threshold/ })
    expect(hit.getAttribute("class")).toContain("focus-visible:outline-2")
    expect(container.querySelector("[data-autoplay]")).toBeNull()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("example renders the threshold legend", () => {
    render(<Example />)
    expect(screen.getByText(/ALERT AT/)).toBeTruthy()
  })
})
