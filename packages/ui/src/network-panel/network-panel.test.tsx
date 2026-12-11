import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NetworkPanel } from "./network-panel"
import { networkPanelVariants } from "./network-panel.variants"
import Example from "./examples/network-panel"

const REQUESTS = [
  { id: "r1", method: "GET", url: "https://api.kumi.dev/orders", status: 200, durationMs: 84, sizeBytes: 1024 },
  { id: "r2", method: "POST", url: "https://api.kumi.dev/checkout", status: 500, durationMs: 1200, sizeBytes: 128 },
]

describe("NetworkPanel", () => {
  it("renders method badges and status tones", () => {
    render(<NetworkPanel requests={REQUESTS} />)
    expect(screen.getAllByText("GET").length).toBeGreaterThan(0)
    expect(screen.getAllByText("POST").length).toBeGreaterThan(0)
    expect(screen.getByText("1.20 s")).toBeTruthy()
    expect(screen.getByText("1.0 KB")).toBeTruthy()
  })

  it("filters by method chip and search, and selects a row", () => {
    const onSelectRequest = vi.fn()
    render(<NetworkPanel requests={REQUESTS} onSelectRequest={onSelectRequest} />)
    fireEvent.click(screen.getByRole("button", { name: "POST" }))
    expect(screen.getByText(/checkout/)).toBeTruthy()
    expect(screen.queryByText(/\/orders/)).toBeNull()
    fireEvent.click(screen.getByText(/checkout/))
    expect(onSelectRequest).toHaveBeenCalled()
    fireEvent.change(screen.getByLabelText("Filter requests"), { target: { value: "500" } })
    expect(screen.getByText(/500/)).toBeTruthy()
  })

  it("selects a row from the keyboard", () => {
    const onSelectRequest = vi.fn()
    const { container } = render(<NetworkPanel requests={REQUESTS} onSelectRequest={onSelectRequest} />)
    const row = container.querySelector("tbody tr")
    expect(row?.getAttribute("tabindex")).toBe("0")
    fireEvent.keyDown(row as Element, { key: "Enter" })
    expect(onSelectRequest).toHaveBeenCalledWith(REQUESTS[0])
    expect(row?.getAttribute("data-selected")).toBe("true")
    expect(row?.className).toContain("focus-visible:ring-3")
  })

  it("example clears requests and stays static under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Clear requests" }))
    expect(screen.getByText("No requests captured.")).toBeTruthy()
    expect(networkPanelVariants({ variant: "panel" })).toContain("bg-popover")
    const stage = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
