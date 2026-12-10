import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MonitorList } from "./monitor-list"
import { MonitorListExample } from "./examples/monitor-list"

const MONITORS = [
  { id: "api", name: "API health", status: "up" as const, uptime: 99.98 },
  { id: "search", name: "Search indexer", status: "down" as const, uptime: 97.2 },
]

describe("MonitorList", () => {
  it("renders monitors with status counts", () => {
    render(<MonitorList monitors={MONITORS} />)
    expect(screen.getByText("API health")).toBeTruthy()
    expect(screen.getByText("1 UP")).toBeTruthy()
    expect(screen.getByText("1 DOWN")).toBeTruthy()
  })

  it("exposes a data-slot", () => {
    const { container } = render(<MonitorList monitors={MONITORS} />)
    expect(container.querySelector('[data-slot="monitor-list"]')).toBeTruthy()
  })

  it("filters to down monitors only", () => {
    render(<MonitorList monitors={MONITORS} />)
    fireEvent.click(screen.getByRole("button", { name: "Down" }))
    expect(screen.queryByText("API health")).toBeNull()
    expect(screen.getByText("Search indexer")).toBeTruthy()
  })

  it("filters from the interactive example", () => {
    render(<MonitorListExample />)
    fireEvent.click(screen.getAllByRole("button", { name: "Up" })[0] as HTMLElement)
    expect(screen.queryByText("Search indexer")).toBeNull()
  })
})
