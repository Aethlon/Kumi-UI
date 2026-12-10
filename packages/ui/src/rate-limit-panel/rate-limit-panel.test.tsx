import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RateLimitPanel } from "./rate-limit-panel"
import { RateLimitPanelExample } from "./examples/rate-limit-panel"

describe("RateLimitPanel", () => {
  it("renders meters with dotmatrix countdowns", () => {
    render(
      <RateLimitPanel
        live={false}
        limits={[{ id: "rpm", label: "Requests / min", used: 42, limit: 60, unit: "req", resetSeconds: 38 }]}
      />,
    )
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-label")).toBe("Requests / min")
    expect(meter.getAttribute("aria-valuetext")).toContain("resets in 00:38")
    expect(screen.getByText("00:38")).toBeTruthy()
  })

  it("marks exhausted windows at cap", () => {
    const { container } = render(
      <RateLimitPanel
        live={false}
        limits={[{ id: "rpm", label: "Requests / min", used: 60, limit: 60, resetSeconds: 12 }]}
      />,
    )
    expect(screen.getByText("AT CAP")).toBeTruthy()
    expect(container.querySelector('[data-tone="rose"]')).toBeTruthy()
  })

  it("shows the empty state", () => {
    render(<RateLimitPanel limits={[]} />)
    expect(screen.getByText("No rate limits configured.")).toBeTruthy()
  })

  it("increments usage from the interactive example", () => {
    render(<RateLimitPanelExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Simulate burst" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
