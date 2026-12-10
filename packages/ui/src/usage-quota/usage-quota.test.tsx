import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UsageQuota } from "./usage-quota"
import { UsageQuotaExample } from "./examples/usage-quota"

const quotas = [
  { id: "tokens", label: "Tokens", used: 1_240_000, limit: 2_000_000, unit: "tok" },
  { id: "requests", label: "Requests", used: 4950, limit: 5000, unit: "req" },
]

describe("UsageQuota", () => {
  it("renders one meter per quota row", () => {
    render(<UsageQuota quotas={quotas} />)
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0]?.getAttribute("aria-label")).toBe("Tokens")
    expect(meters[0]?.getAttribute("aria-valuetext")).toContain("1.2M of 2M")
  })

  it("shows the empty state", () => {
    render(<UsageQuota quotas={[]} />)
    expect(screen.getByText("No quotas configured.")).toBeTruthy()
  })

  it("stages its rows on mount and tweens quota changes", () => {
    const { container, rerender } = render(<UsageQuota quotas={quotas} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const indicator = container.querySelector('[data-slot="progress-indicator"]')
    expect(indicator?.className).toContain("duration-500")
    expect(indicator?.className).toContain("motion-reduce:transition-none")
    expect(container.querySelectorAll('[data-motion="roll"]').length).toBeGreaterThan(0)

    rerender(
      <UsageQuota
        quotas={[
          { id: "tokens", label: "Tokens", used: 1_900_000, limit: 2_000_000, unit: "tok" },
          { id: "requests", label: "Requests", used: 4950, limit: 5000, unit: "req" },
        ]}
      />,
    )
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("1900000")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuetext")).toContain("95%")
  })

  it("updates token usage from the interactive example", () => {
    render(<UsageQuotaExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Consume 120K tokens" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
