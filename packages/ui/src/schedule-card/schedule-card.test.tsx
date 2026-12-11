import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ScheduleCard } from "./schedule-card"
import Example from "./examples/schedule-card"

describe("ScheduleCard", () => {
  it("renders title, runs, frequency and entries", () => {
    const { container } = render(
      <ScheduleCard
        title="nightly-report"
        nextRun="09:00"
        lastRun="08:00"
        frequency="Daily · 09:00 UTC"
        status="running"
        entries={[{ id: "export", label: "export-warehouse", time: "09:00" }]}
      />,
    )
    expect(container.querySelector('[data-slot="schedule-card"]')).toBeTruthy()
    expect(screen.getByText("nightly-report")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
    expect(screen.getByText("Daily · 09:00 UTC")).toBeTruthy()
    expect(screen.getByText("export-warehouse")).toBeTruthy()
  })

  it("calls onRunNow from the button", () => {
    const onRunNow = vi.fn()
    render(<ScheduleCard onRunNow={onRunNow} />)
    fireEvent.click(screen.getByRole("button", { name: /run now/i }))
    expect(onRunNow).toHaveBeenCalledTimes(1)
  })

  it("Run now is a 44px target and status is printed beside its tone", () => {
    render(<ScheduleCard status="failed" onRunNow={vi.fn()} />)
    const button = screen.getByRole("button", { name: /run now/i })
    expect(button.className).toContain("min-h-11")
    expect(screen.getByText("Failed")).toBeTruthy()
  })

  it("example Run now marks the schedule done", () => {
    render(<Example />)
    expect(screen.getByText("Scheduled")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /run now/i }))
    expect(screen.getByText("Done")).toBeTruthy()
  })

  it("shows the empty-runs note when nothing is recorded", () => {
    render(<ScheduleCard />)
    expect(screen.getByText("NO RUNS RECORDED")).toBeTruthy()
  })
})
