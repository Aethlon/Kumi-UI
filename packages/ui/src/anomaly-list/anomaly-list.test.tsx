import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AnomalyList } from "./anomaly-list"
import { anomalyListRowVariants } from "./anomaly-list.variants"

const ITEMS = [
  {
    id: "a1",
    title: "Latency above baseline",
    metric: "ms p95",
    observed: "486 ms",
    expected: "352 ms",
    deviationPercent: 38.2,
    tone: "warning" as const,
    time: "08:42",
  },
  { id: "a2", title: "Errors spiked", deviationPercent: 512.5, tone: "critical" as const },
]

afterEach(cleanup)

describe("AnomalyList", () => {
  it("renders rows with deviation and observed vs expected", () => {
    const { container } = render(<AnomalyList items={ITEMS} />)
    expect(screen.getByText("Latency above baseline")).toBeTruthy()
    expect(screen.getByText("+38.2%")).toBeTruthy()
    expect(screen.getByText(/486 ms vs 352 ms/)).toBeTruthy()
    expect(container.querySelector('[data-slot="anomaly-list"]')).toBeTruthy()
  })

  it("marks selection and reports clicks", () => {
    const onSelect = vi.fn()
    render(<AnomalyList items={ITEMS} selectedId="a2" onSelect={onSelect} />)
    const row = screen.getByRole("button", { name: /errors spiked/i })
    expect(row.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(row)
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "a2" }))
  })

  it("renders the empty state", () => {
    render(<AnomalyList items={[]} emptyLabel="All within band." />)
    expect(screen.getByText("All within band.")).toBeTruthy()
  })

  it("row variants include hover treatment", () => {
    expect(anomalyListRowVariants({ selected: false })).toContain("hover:bg-accent/60")
    expect(anomalyListRowVariants({ selected: true })).toContain("bg-accent")
  })
})
