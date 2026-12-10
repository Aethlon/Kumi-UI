import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { PerfCard } from "./perf-card"
import Example from "./examples/perf-card"

const metrics = [
  { id: "lcp", label: "Largest Contentful Paint", score: 92, value: "1.9 s" },
  { id: "cls", label: "Cumulative Layout Shift", score: 88, value: "0.04" },
]

describe("PerfCard", () => {
  it("averages metrics into an overall score with a grade", () => {
    const { container } = render(<PerfCard metrics={metrics} url="kumi.dev/docs" />)
    expect(container.querySelector('[data-slot="perf-card"]')).toBeTruthy()
    expect(container.querySelector("[data-perf-score]")?.textContent).toBe("90")
    expect(screen.getByText("Good")).toBeTruthy()
    expect(screen.getByText("Largest Contentful Paint")).toBeTruthy()
    expect(screen.getByText("1.9 s")).toBeTruthy()
    expect(screen.getByText("kumi.dev/docs")).toBeTruthy()
  })

  it("grades low scores as Poor", () => {
    render(<PerfCard metrics={[{ id: "lcp", label: "LCP", score: 30 }]} />)
    expect(screen.getByText("Poor")).toBeTruthy()
  })

  it("shows an empty state with no metrics", () => {
    const { container } = render(<PerfCard metrics={[]} />)
    expect(screen.getByText("No metrics measured")).toBeTruthy()
    expect(container.querySelector("[data-perf-score]")?.textContent).toBe("0")
  })

  it("example slowing LCP drops the grade", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Slow down LCP" }))
    expect(container.querySelector("[data-perf-score]")?.textContent).toBe("84")
    expect(screen.getByText("Needs work")).toBeTruthy()
  })
})
