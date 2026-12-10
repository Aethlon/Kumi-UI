import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BenchmarkTable } from "./benchmark-table"
import type { BenchmarkTableRun } from "./benchmark-table.types"
import Example from "./examples/benchmark-table"

const runs: BenchmarkTableRun[] = [
  {
    id: "baseline",
    label: "main",
    commit: "a1b2c3d",
    status: "passed" as const,
    metrics: { render: 18.0, bundle: 214 },
  },
  {
    id: "pr-42",
    label: "pr-42",
    status: "failed" as const,
    metrics: { render: 12.4 },
  },
]

describe("BenchmarkTable", () => {
  it("renders runs, metrics, status and the baseline row", () => {
    const { container } = render(
      <BenchmarkTable
        runs={runs}
        baselineRunId="baseline"
        metricLabels={{ render: "Render ms", bundle: "Bundle KB" }}
      />,
    )
    expect(container.querySelector('[data-slot="benchmark-table"]')).toBeTruthy()
    expect(screen.getByRole("table", { name: "Benchmark runs" })).toBeTruthy()
    expect(screen.getByText("Render ms")).toBeTruthy()
    expect(screen.getByText("main")).toBeTruthy()
    expect(screen.getByText("a1b2c3d")).toBeTruthy()
    expect(screen.getByText("BASELINE")).toBeTruthy()
    expect(screen.getByText("Failed")).toBeTruthy()
    expect(screen.getAllByText("—").length).toBe(1) // pr-42 has no bundle metric
    expect(container.querySelector('[data-run="baseline"]')?.getAttribute("data-baseline")).toBe("true")
  })

  it("shows an empty state", () => {
    render(<BenchmarkTable runs={[]} />)
    expect(screen.getByText("No benchmark runs")).toBeTruthy()
  })

  it("example sort toggle reorders rows by render time", () => {
    const { container } = render(<Example />)
    const firstRowLabel = () =>
      container.querySelectorAll("[data-run]")[0]?.getAttribute("data-run")
    expect(firstRowLabel()).toBe("baseline")
    fireEvent.click(screen.getByRole("button", { name: /sort by render/i }))
    // pr-42 renders fastest (12.4ms), so ascending sort puts it first.
    expect(firstRowLabel()).toBe("pr-42")
  })
})
