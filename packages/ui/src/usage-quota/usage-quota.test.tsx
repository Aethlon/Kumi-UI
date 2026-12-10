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

  it("updates token usage from the interactive example", () => {
    render(<UsageQuotaExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Consume 120K tokens" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
