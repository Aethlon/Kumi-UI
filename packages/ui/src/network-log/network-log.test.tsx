import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NetworkLog } from "./network-log"
import { networkLogVariants } from "./network-log.variants"
import Example from "./examples/network-log"

const ENTRIES = [
  { id: "e1", method: "GET", url: "/api/orders", status: 200, durationMs: 84, timestamp: "08:42:01", sizeBytes: 1024 },
  { id: "e2", method: "POST", url: "/api/checkout", status: 500, durationMs: 930, timestamp: "08:42:04", sizeBytes: 96 },
]

describe("NetworkLog", () => {
  it("renders rows with status tones and expands detail", () => {
    render(<NetworkLog entries={ENTRIES} />)
    fireEvent.click(screen.getByRole("button", { name: /\/api\/orders/ }))
    expect(screen.getByText("duration")).toBeTruthy()
    expect(screen.getByText("1.0 KB")).toBeTruthy()
  })

  it("filters by status class and pauses the live indicator", () => {
    const onSelectEntry = vi.fn()
    render(<NetworkLog entries={ENTRIES} onSelectEntry={onSelectEntry} />)
    fireEvent.click(screen.getByRole("button", { name: "5xx" }))
    expect(screen.queryByText("/api/orders")).toBeNull()
    expect(screen.getByText("/api/checkout")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Pause live log" }))
    expect(screen.getByText("PAUSED")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /\/api\/checkout/ }))
    expect(onSelectEntry).toHaveBeenCalled()
  })

  it("example appends entries live", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Append a health check" }))
    expect(screen.getAllByText("/api/health").length).toBeGreaterThan(0)
    expect(networkLogVariants()).toContain("bg-card")
  })
})
