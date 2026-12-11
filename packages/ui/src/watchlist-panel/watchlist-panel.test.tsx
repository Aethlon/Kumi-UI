import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WatchlistPanel } from "./watchlist-panel"
import { WatchlistPanelExample } from "./examples/watchlist-panel"

const ITEMS = [
  { id: "lat", label: "p95 latency", value: "842 ms", status: "breached" as const },
  { id: "cpu", label: "CPU util", value: "61 %", status: "ok" as const },
]

describe("WatchlistPanel", () => {
  it("renders rows with values and statuses", () => {
    render(<WatchlistPanel items={ITEMS} />)
    expect(screen.getByText("p95 latency")).toBeTruthy()
    expect(screen.getByText("842 ms")).toBeTruthy()
    expect(screen.getByText("BREACHED")).toBeTruthy()
    expect(screen.getByText(/2 OF 2 WATCHED/)).toBeTruthy()
  })

  it("exposes a data-slot", () => {
    const { container } = render(<WatchlistPanel items={ITEMS} />)
    expect(container.querySelector('[data-slot="watchlist-panel"]')).toBeTruthy()
  })

  it("filters rows from the search input", () => {
    render(<WatchlistPanel items={ITEMS} />)
    fireEvent.change(screen.getByRole("searchbox", { name: "Filter watchlist" }), {
      target: { value: "cpu" },
    })
    expect(screen.queryByText("p95 latency")).toBeNull()
    expect(screen.getByText("CPU util")).toBeTruthy()
  })

  it("restores rows and the watched count when the filter clears", () => {
    render(<WatchlistPanel items={ITEMS} />)
    const search = screen.getByRole("searchbox", { name: "Filter watchlist" })
    expect(search.className).toContain("h-11")
    fireEvent.change(search, { target: { value: "cpu" } })
    expect(screen.getByText(/1 OF 2 WATCHED/)).toBeTruthy()
    fireEvent.change(search, { target: { value: "" } })
    expect(screen.getByText("p95 latency")).toBeTruthy()
    expect(screen.getByText(/2 OF 2 WATCHED/)).toBeTruthy()
  })

  it("shows the empty state from the interactive example", () => {
    render(<WatchlistPanelExample />)
    fireEvent.change(screen.getAllByRole("searchbox", { name: "Filter watchlist" })[0] as HTMLElement, {
      target: { value: "zzzz" },
    })
    expect(screen.getByText(/No watched metrics match/)).toBeTruthy()
  })
})
