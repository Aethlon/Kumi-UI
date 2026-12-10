import { fireEvent, render, screen } from "@testing-library/react"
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
  })

  it("exposes a data-slot and a below-threshold tone", () => {
    const { container } = render(<CoverageBar percent={52} />)
    const root = container.querySelector('[data-slot="coverage-bar"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("Below threshold")).toBeTruthy()
  })

  it("updates from the interactive example", () => {
    render(<CoverageBarExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Decrease coverage" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
