import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { DiagnosticsPanelPro } from "./diagnostics-panel-pro"
import type { DiagnosticsProCheck } from "./diagnostics-panel-pro.types"

const CHECKS: DiagnosticsProCheck[] = [
  { id: "api", label: "API reachable", status: "pass", detail: "42 ms", group: "Network" },
  { id: "dns", label: "DNS resolution", status: "pass", group: "Network" },
  { id: "db", label: "Database", status: "warn", detail: "Replica lag 41s", group: "Storage" },
  { id: "index", label: "Search index", status: "fail", detail: "Replica down", duration: "12 ms", group: "Storage" },
]

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("DiagnosticsPanelPro", () => {
  it("renders grouped checks with counts and fail/warn badges", () => {
    const { container } = render(<DiagnosticsPanelPro checks={CHECKS} />)
    expect(container.querySelector('[data-slot="diagnostics-panel-pro"]')).toBeTruthy()
    expect(screen.getByText("Network")).toBeTruthy()
    expect(screen.getByText("Storage")).toBeTruthy()
    expect(screen.getByText("API reachable")).toBeTruthy()
    expect(screen.getByText("2 PASS · 1 WARN · 1 FAIL")).toBeTruthy()
    expect(screen.getByText("1 FAIL")).toBeTruthy()
    expect(screen.getByText("1 WARN")).toBeTruthy()
    expect(screen.getByText("12 ms")).toBeTruthy()
    expect(screen.getAllByText("Pass").length).toBe(2)
  })

  it("runs checks: pending first, then settled results, callback and last-run label", () => {
    const onRunComplete = vi.fn()
    const { container } = render(
      <DiagnosticsPanelPro checks={CHECKS} runDurationMs={500} onRunComplete={onRunComplete} lastRunAt="08:42" />,
    )
    expect(screen.getByText(/LAST RUN 08:42/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Run checks/ }))
    expect(screen.getByText("RUNNING")).toBeTruthy()
    expect(container.querySelectorAll('[data-status="pending"]').length).toBe(4)
    expect((screen.getByRole("button", { name: /Running/ }) as HTMLButtonElement).disabled).toBe(true)

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText("2 PASS · 1 WARN · 1 FAIL")).toBeTruthy()
    expect(onRunComplete).toHaveBeenCalledWith(CHECKS)
  })

  it("shows RUN COMPLETE after a run without a lastRunAt label", () => {
    render(<DiagnosticsPanelPro checks={CHECKS} runDurationMs={100} />)
    fireEvent.click(screen.getByRole("button", { name: /Run checks/ }))
    act(() => {
      vi.advanceTimersByTime(100)
    })
    expect(screen.getByText(/RUN COMPLETE/)).toBeTruthy()
  })

  it("clears its run timer on unmount", () => {
    const clearSpy = vi.spyOn(globalThis, "clearTimeout")
    const { unmount } = render(<DiagnosticsPanelPro checks={CHECKS} runDurationMs={5000} />)
    fireEvent.click(screen.getByRole("button", { name: /Run checks/ }))
    unmount()
    expect(clearSpy).toHaveBeenCalled()
  })

  it("shows an empty state without checks", () => {
    render(<DiagnosticsPanelPro checks={[]} />)
    expect(screen.getByText("No checks configured.")).toBeTruthy()
  })

  it("tweens run state: summary pop, staggered results and reduced-motion-safe spin", () => {
    const { container } = render(<DiagnosticsPanelPro checks={CHECKS} runDurationMs={100} />)
    const runButton = screen.getByRole("button", { name: /Run checks/ })
    expect(runButton.className).toContain("min-h-11")
    expect(runButton.className).toContain("active:scale-[0.98]")
    expect(container.querySelector('[aria-live="polite"] [class*="s02-item-in"]')).toBeTruthy()
    expect(container.querySelector("ul.s02-list-in")).toBeTruthy()

    fireEvent.click(runButton)
    const spinner = container.querySelector(".animate-spin") as SVGElement
    expect(spinner.getAttribute("class")).toContain("motion-reduce:animate-none")

    act(() => {
      vi.advanceTimersByTime(100)
    })
    const passRow = container.querySelector('[data-status="pass"]') as HTMLElement
    expect(passRow.querySelector('[class*="s02-item-in"]')).toBeTruthy()
  })
})
