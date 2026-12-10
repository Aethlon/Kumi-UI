import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TestRunPanel } from "./test-run-panel"

const SUITES = [
  { id: "unit", name: "unit", passed: 8, failed: 2, skipped: 1, duration: "4.2s" },
  { id: "arch", name: "architecture", passed: 6, failed: 0 },
]

describe("TestRunPanel", () => {
  it("renders overall counts, progress and per-suite rows", () => {
    const { container } = render(<TestRunPanel suites={SUITES} />)
    expect(screen.getByText("14/17 passed")).toBeTruthy()
    expect(screen.getByText("2 failed")).toBeTruthy()
    expect(screen.getByText("failing")).toBeTruthy()
    expect(screen.getByText("unit")).toBeTruthy()
    expect(screen.getByText(/8p · 2f · 1s/)).toBeTruthy()
    expect(container.querySelector('[data-slot="test-run-panel"]')).toBeTruthy()
  })

  it("calls onRerun and disables the button while running", () => {
    const onRerun = vi.fn()
    const { rerender } = render(<TestRunPanel suites={SUITES} onRerun={onRerun} />)
    fireEvent.click(screen.getByRole("button", { name: /Re-run/ }))
    expect(onRerun).toHaveBeenCalledTimes(1)

    rerender(<TestRunPanel suites={SUITES} onRerun={onRerun} running />)
    expect(screen.getByText("running")).toBeTruthy()
    expect((screen.getByRole("button", { name: /Running/ }) as HTMLButtonElement).disabled).toBe(true)
  })
})
