import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CoverageBar } from "./coverage-bar"
import { CoverageBarExample } from "./examples/coverage-bar"

describe("CoverageBar", () => {
  it("renders percent as a meter with threshold text", () => {
    render(<CoverageBar percent={84} coveredLines={1240} totalLines={1476} />)
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("84")
    expect(meter.getAttribute("aria-label")).toBe("Test coverage")
    expect(screen.getByText(/1,240 \/ 1,476 LINES/)).toBeTruthy()
    expect(document.querySelector('[data-slot="coverage-bar"]')?.getAttribute("data-percent")).toBe("84")
  })

  it("exposes a data-slot and a below-threshold tone", () => {
    const { container } = render(<CoverageBar percent={52} />)
    const root = container.querySelector('[data-slot="coverage-bar"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Below threshold")).toBeTruthy()
  })

  it("renders the living example with its initial percent", () => {
    render(<CoverageBarExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("84")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuetext")).toContain("84 percent")
  })

  it("flips tone when percent drops below threshold", () => {
    const { container, rerender } = render(<CoverageBar percent={90} />)
    expect(container.querySelector('[data-slot="coverage-bar"]')?.getAttribute("data-tone")).toBe("emerald")
    rerender(<CoverageBar percent={40} />)
    expect(container.querySelector('[data-slot="coverage-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Below threshold")).toBeTruthy()
  })
})
