import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ScheduleView } from "./schedule-view"
import Example from "./examples/schedule-view"

const days = [
  {
    day: "Mon",
    date: "Jan 12",
    jobs: [{ id: "r1", title: "nightly-report", time: "09:00", status: "done" as const }],
  },
  { day: "Tue", date: "Jan 13", jobs: [] },
]

describe("ScheduleView", () => {
  it("renders days, jobs and the job count", () => {
    const { container } = render(<ScheduleView days={days} weekLabel="WEEK 03" />)
    expect(container.querySelector('[data-slot="schedule-view"]')).toBeTruthy()
    expect(screen.getByText("Mon")).toBeTruthy()
    expect(screen.getByText("nightly-report")).toBeTruthy()
    expect(screen.getByText(/09:00 · Done/)).toBeTruthy()
    expect(screen.getByText("No jobs")).toBeTruthy()
    expect(screen.getByText("1 JOBS")).toBeTruthy()
  })

  it("fires onJobClick with the job and day index", () => {
    const onJobClick = vi.fn()
    render(<ScheduleView days={days} onJobClick={onJobClick} />)
    fireEvent.click(screen.getByRole("button", { name: /nightly-report/ }))
    expect(onJobClick).toHaveBeenCalledWith(days[0]?.jobs[0], 0)
  })

  it("shows an empty state", () => {
    render(<ScheduleView days={[]} />)
    expect(screen.getByText("No schedule")).toBeTruthy()
  })

  it("job rows are 44px press targets with a focus equivalent", () => {
    render(<ScheduleView days={days} onJobClick={vi.fn()} />)
    const job = screen.getByRole("button", { name: /nightly-report/ })
    expect(job.className).toContain("min-h-11")
    expect(job.className).toContain("active:scale-[0.98]")
    expect(job.className).toContain("focus-visible:bg-accent")
  })

  it("example toggles a job to done on click", () => {
    render(<Example />)
    const job = screen.getByRole("button", { name: /email-digest/ })
    expect(job.textContent).toContain("Scheduled")
    fireEvent.click(job)
    expect(screen.getByRole("button", { name: /email-digest/ }).textContent).toContain("Done")
  })
})
