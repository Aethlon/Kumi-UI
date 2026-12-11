import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WatchlistCard } from "./watchlist-card"
import { WatchlistCardExample } from "./examples/watchlist-card"

describe("WatchlistCard", () => {
  it("renders its value and derived breach state", () => {
    render(<WatchlistCard label="p95 latency" value={842} unit="ms" threshold={800} />)
    expect(screen.getByText("p95 latency")).toBeTruthy()
    expect(screen.getByText("842")).toBeTruthy()
    expect(screen.getByText("BREACHED")).toBeTruthy()
    expect(screen.getByText(/ALERT ABOVE 800 MS/)).toBeTruthy()
  })

  it("exposes a data-slot and watched state", () => {
    const { container } = render(<WatchlistCard value={100} />)
    const root = container.querySelector('[data-slot="watchlist-card"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-watched")).toBe("true")
  })

  it("toggles watching from the eye button", () => {
    render(<WatchlistCard label="p95 latency" value={100} />)
    const toggle = screen.getByRole("button", { name: "Stop watching p95 latency" })
    expect(toggle.getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "Watch p95 latency" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("moves status OK -> WARNING -> BREACHED as the value crosses the limit", () => {
    const { container, rerender } = render(
      <WatchlistCard label="p95 latency" value={100} unit="ms" threshold={800} />,
    )
    const root = container.querySelector('[data-slot="watchlist-card"]')
    expect(root?.getAttribute("data-status")).toBe("ok")
    expect(screen.getByText("OK")).toBeTruthy()

    rerender(<WatchlistCard label="p95 latency" value={760} unit="ms" threshold={800} />)
    expect(root?.getAttribute("data-status")).toBe("warning")
    expect(screen.getByText("WARNING")).toBeTruthy()

    rerender(<WatchlistCard label="p95 latency" value={842} unit="ms" threshold={800} />)
    expect(root?.getAttribute("data-status")).toBe("breached")
    expect(screen.getByText("BREACHED")).toBeTruthy()
  })

  it("renders the living example in the warning band and toggles watching", () => {
    render(<WatchlistCardExample />)
    expect(screen.getByText("760")).toBeTruthy()
    expect(screen.getByText("WARNING")).toBeTruthy()
    const toggle = screen.getByRole("button", { name: "Stop watching p95 latency" })
    expect(toggle.className).toContain("size-11")
    fireEvent.click(toggle)
    expect(screen.getByRole("button", { name: "Watch p95 latency" }).getAttribute("aria-pressed")).toBe("false")
  })
})
