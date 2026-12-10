import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TestRunPanel } from "./test-run-panel"
import Example from "./examples/test-run-panel"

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

  it("carries state hues on suite indicators, not on body text", () => {
    const { container } = render(<TestRunPanel suites={SUITES} />)
    const failing = container.querySelector('[data-state="fail"]')
    expect(failing?.querySelector(".bg-rx-rose")).toBeTruthy()
    expect(failing?.querySelector('[role="img"]')?.getAttribute("aria-label")).toBe("failing")
    const passing = container.querySelector('[data-state="pass"]')
    expect(passing?.querySelector(".bg-rx-emerald")).toBeTruthy()
    expect(container.querySelector('[data-overall="failing"]')).toBeTruthy()
  })

  it("rolls the percentage and transitions the progress fill on rerender", () => {
    const { container, rerender } = render(<TestRunPanel suites={SUITES} />)
    const bar = screen.getByRole("progressbar", { name: "14 of 17 tests passed" })
    expect(bar.getAttribute("aria-valuenow")).toBe("100")
    const roll = container.querySelector('[aria-live="polite"] span')
    expect(roll?.className).toContain("motion-safe:animate-")
    expect(roll?.className).toContain("motion-reduce:animate-none")

    rerender(<TestRunPanel running suites={[{ id: "unit", name: "unit", passed: 2, failed: 0, total: 8, state: "running" }]} />)
    expect(container.querySelector('[data-overall="running"]')).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "2 of 8 tests passed" }).getAttribute("aria-valuenow")).toBe("25")

    rerender(<TestRunPanel suites={[{ id: "unit", name: "unit", passed: 10, failed: 0 }]} />)
    expect(container.querySelector('[data-overall="passing"]')).toBeTruthy()
    expect(screen.getByRole("progressbar", { name: "10 of 10 tests passed" }).getAttribute("aria-valuenow")).toBe("100")
  })

  it("stages the suite list and keeps long runs scrollable", () => {
    const { container } = render(<TestRunPanel suites={SUITES} />)
    const list = container.querySelector("ul")
    expect(list?.className).toContain("s02-list-in")
    expect(list?.className).toContain("overscroll-contain")
    expect(list?.className).toContain("overflow-y-auto")
  })

  it("renders a living example that parks under reduced motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("Run #412 · unit + architecture")).toBeTruthy()
  })
})
