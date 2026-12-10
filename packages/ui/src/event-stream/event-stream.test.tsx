import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { EventStream } from "./event-stream"

const samples = [
  { id: "s1", title: "invoice.paid", time: "08:42", kind: "event" as const, source: "billing" },
  { id: "s2", title: "Deploy finished", time: "08:43", kind: "success" as const, source: "ci" },
]

describe("event-stream", () => {
  it("renders seeded events", () => {
    render(<EventStream defaultEvents={samples} />)
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    expect(screen.getByText("Deploy finished")).toBeTruthy()
    expect(screen.getByRole("log")).toBeTruthy()
  })

  it("emits the next sample event when uncontrolled", () => {
    render(<EventStream defaultEvents={[]} sampleEvents={samples} />)
    fireEvent.click(screen.getByRole("button", { name: "Emit event" }))
    expect(screen.getByText("invoice.paid")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Emit event" }))
    expect(screen.getByText("Deploy finished")).toBeTruthy()
  })

  it("clears uncontrolled events and calls onClear when controlled", () => {
    const onClear = vi.fn()
    const { rerender } = render(<EventStream defaultEvents={samples} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(screen.getByText(/No events yet/)).toBeTruthy()

    rerender(<EventStream events={samples} onClear={onClear} />)
    fireEvent.click(screen.getByRole("button", { name: "Clear" }))
    expect(onClear).toHaveBeenCalledTimes(1)
  })

  it("toggles pause state", () => {
    render(<EventStream defaultEvents={samples} sampleEvents={samples} autoAppend={false} />)
    const pause = screen.getByRole("button", { name: /Pause/ })
    fireEvent.click(pause)
    expect(screen.getByRole("button", { name: /Resume/ }).getAttribute("aria-pressed")).toBe("true")
  })
})
