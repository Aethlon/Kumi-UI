import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { DiagnosticsCard } from "./diagnostics-card"

const CHECKS = [
  { id: "api", label: "API reachable", status: "pass" as const, detail: "42 ms" },
  { id: "queue", label: "Queue depth", status: "warn" as const, detail: "128 jobs waiting" },
  { id: "index", label: "Search index", status: "fail" as const, detail: "Replica lag 41 s" },
]

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("DiagnosticsCard", () => {
  it("renders check rows with status words and a counts summary", () => {
    const { container } = render(<DiagnosticsCard checks={CHECKS} />)
    expect(container.querySelector('[data-slot="diagnostics-card"]')).toBeTruthy()
    expect(screen.getByText("API reachable")).toBeTruthy()
    expect(screen.getByText("1 PASS · 1 WARN · 1 FAIL")).toBeTruthy()
    expect(screen.getByText("Pass")).toBeTruthy()
    expect(screen.getByText("Warn")).toBeTruthy()
    expect(screen.getByText("Fail")).toBeTruthy()
  })

  it("runs checks: pending first, then settled results and callback", () => {
    const onRunComplete = vi.fn()
    const { container } = render(
      <DiagnosticsCard checks={CHECKS} runDurationMs={500} onRunComplete={onRunComplete} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Run checks/ }))
    expect(screen.getByText("RUNNING")).toBeTruthy()
    expect(container.querySelectorAll('[data-status="pending"]').length).toBe(3)
    expect((screen.getByRole("button", { name: /Running/ }) as HTMLButtonElement).disabled).toBe(true)

    act(() => { vi.advanceTimersByTime(500) })
    expect(screen.getByText("1 PASS · 1 WARN · 1 FAIL")).toBeTruthy()
    expect(onRunComplete).toHaveBeenCalledWith(CHECKS)
  })

  it("clears its run timer on unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearTimeout")
    const { unmount } = render(<DiagnosticsCard checks={CHECKS} runDurationMs={5000} />)
    fireEvent.click(screen.getByRole("button", { name: /Run checks/ }))
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })

  it("stages check rows in and gives the run control a 44px target", () => {
    const { container } = render(<DiagnosticsCard checks={CHECKS} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(screen.getByRole("button", { name: /Run checks/ }).className).toContain("min-h-11")
    const row = container.querySelector('[data-diagnostic-check="api"]')
    expect(row?.getAttribute("data-status")).toBe("pass")
  })

  it("shows an empty state without checks", () => {
    render(<DiagnosticsCard checks={[]} />)
    expect(screen.getByText("No checks configured.")).toBeTruthy()
  })
})
