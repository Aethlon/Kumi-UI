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

  it("crosses into breach from the interactive example", () => {
    render(<WatchlistCardExample />)
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    fireEvent.click(screen.getByRole("button", { name: "Increase value" }))
    expect(screen.getByText("BREACHED")).toBeTruthy()
  })
})
