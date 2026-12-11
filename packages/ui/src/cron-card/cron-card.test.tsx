import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CronCard } from "./cron-card"
import Example from "./examples/cron-card"

describe("CronCard", () => {
  it("renders the five fields, human summary and run times", () => {
    const { container } = render(
      <CronCard
        label="nightly-report"
        expression="0 9 * * 1-5"
        human="Weekdays at 09:00"
        nextRun={new Date(2026, 0, 15, 9, 0)}
        lastRun={new Date(2026, 0, 14, 9, 0)}
      />,
    )
    expect(container.querySelector('[data-slot="cron-card"]')).toBeTruthy()
    expect(screen.getByText("MIN")).toBeTruthy()
    expect(screen.getByText("WEEKDAY")).toBeTruthy()
    expect(screen.getByText("Weekdays at 09:00")).toBeTruthy()
    expect(screen.getByText("ENABLED")).toBeTruthy()
    expect(container.textContent).toContain("NEXT 09:00")
    expect(container.textContent).toContain("LAST 09:00")
  })

  it("renders a non-five-field expression as one chip", () => {
    const { container } = render(<CronCard expression="@daily" />)
    expect(container.querySelector("[data-cron-expression]")?.textContent).toContain("@daily")
  })

  it("example pause button flips the badge to PAUSED", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Pause nightly-report" }))
    expect(screen.getByText("PAUSED")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Resume nightly-report" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Resume nightly-report" }).className).toContain("min-h-11")
    fireEvent.click(screen.getByRole("button", { name: "Resume nightly-report" }))
    expect(screen.getByText("ENABLED")).toBeTruthy()
  })

  it("calls onToggle with the next enabled value", () => {
    const onToggle = vi.fn()
    render(<CronCard expression="0 9 * * *" enabled={false} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole("button", { name: /resume/i }))
    expect(onToggle).toHaveBeenCalledWith(true)
  })
})
