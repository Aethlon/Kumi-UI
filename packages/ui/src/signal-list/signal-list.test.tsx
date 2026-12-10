import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SignalList } from "./signal-list"
import { signalListRowVariants } from "./signal-list.variants"

const ITEMS = [
  {
    id: "s1",
    label: "Checkout latency",
    value: "184",
    unit: "ms p95",
    delta: -8.2,
    invertDelta: true,
    status: "healthy" as const,
    data: [240, 228, 221, 210, 198, 184],
  },
  { id: "s2", label: "Error rate", value: "0.42", delta: 3.1, status: "warning" as const },
]

afterEach(cleanup)

describe("SignalList", () => {
  it("renders signal rows with values, deltas and sparklines", () => {
    const { container } = render(<SignalList items={ITEMS} />)
    expect(screen.getByText("Checkout latency")).toBeTruthy()
    expect(screen.getByText("184")).toBeTruthy()
    expect(screen.getByText("-8.2%")).toBeTruthy()
    expect(container.querySelector('[data-slot="sparkline"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="signal-list"]')).toBeTruthy()
  })

  it("marks selection and reports clicks", () => {
    const onSelect = vi.fn()
    render(<SignalList items={ITEMS} selectedId="s2" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /error rate/i })
    expect(row.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "s2" }))
  })

  it("renders the empty state", () => {
    render(<SignalList items={[]} emptyLabel="All quiet." />)
    expect(screen.getByText("All quiet.")).toBeTruthy()
  })

  it("row variants include hover and selected treatments", () => {
    expect(signalListRowVariants({ selected: true })).toContain("bg-accent")
    expect(signalListRowVariants({ selected: false })).toContain("hover:bg-accent/60")
  })
})
