import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TestSummaryCard } from "./test-summary-card"
import { TestSummaryCardExample } from "./examples/test-summary-card"

describe("TestSummaryCard", () => {
  it("renders counts and a meter valuetext with all outcomes", () => {
    render(<TestSummaryCard passed={1281} failed={3} skipped={12} durationLabel="48s" />)
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("1281")
    expect(meter.getAttribute("aria-valuemax")).toBe("1296")
    expect(meter.getAttribute("aria-valuetext")).toContain("1281 passed, 3 failed, 12 skipped")
    expect(screen.getByText("48s")).toBeTruthy()
    expect(screen.getByText(/3 FAILING/)).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<TestSummaryCard passed={0} failed={0} />)
    expect(container.querySelector('[data-slot="test-summary-card"]')).toBeTruthy()
    expect(screen.getByText(/No tests ran yet/)).toBeTruthy()
  })

  it("switches between failing and all-passing in the example", () => {
    render(<TestSummaryCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "All passing" }))
    expect(screen.getByRole("button", { name: "All passing" }).getAttribute("aria-pressed")).toBe("true")
  })
})
