import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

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

  it("filters to down monitors only and reports the change", () => {
    const onFilterChange = vi.fn()
    const { container } = render(<MonitorList monitors={MONITORS} onFilterChange={onFilterChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Down" }))
    expect(onFilterChange).toHaveBeenCalledWith("down")
    expect(screen.queryByText("API health")).toBeNull()
    expect(screen.getByText("Search indexer")).toBeTruthy()
    expect(container.querySelector('[data-slot="monitor-list"]')?.getAttribute("data-filter")).toBe("down")
    expect(screen.getByRole("button", { name: "Down" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("filters from the interactive example", () => {
    render(<MonitorListExample />)
    fireEvent.click(screen.getByRole("button", { name: "Up" }))
    expect(screen.queryByText("Search indexer")).toBeNull()
    expect(screen.getByText(/SHOWING \/ UP/i)).toBeTruthy()
  })

  it("living example is static under reduced motion and hands over on pointer interaction", () => {
    const { container } = render(<MonitorListExample />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
