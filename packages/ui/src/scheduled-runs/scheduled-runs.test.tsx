import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScheduledRuns } from "./scheduled-runs"

const SESSIONS = [
  { day: "Mon", limit: 10, tasks: [{ id: "1", title: "Dependency audit", units: 4 }, { id: "2", title: "Schema lint", units: 3 }] },
  { day: "Tue", limit: 10, tasks: [{ id: "3", title: "Full backfill batch", units: 9, split: true }] },
]

describe("scheduled-runs", () => {
  it("renders the first session selected with its task list", () => {
    render(<ScheduledRuns sessions={SESSIONS} />)
    expect(screen.getAllByText("Mon").length).toBeGreaterThan(0)
    expect(screen.getByRole("button", { name: /Mon/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("list", { name: "Mon tasks" })).toBeTruthy()
  })

  it("selection moves the telemetry and restages the task list", () => {
    const { container } = render(<ScheduledRuns sessions={SESSIONS} />)
    const listBefore = screen.getByRole("list", { name: "Mon tasks" })
    fireEvent.click(screen.getByRole("button", { name: /Tue/ }))
    expect(screen.getByRole("button", { name: /Tue/ }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Mon/ }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByRole("list", { name: "Tue tasks" })).not.toBe(listBefore)
    expect(container.querySelector('[data-slot="agent-telemetry-strip"]')?.textContent).toContain("Tue")
  })

  it("carries press feedback and a one-shot stagger", () => {
    const { container } = render(<ScheduledRuns sessions={SESSIONS} />)
    const tile = screen.getByRole("button", { name: /Mon/ })
    expect(tile.className).toContain("active:scale-[0.98]")
    expect(tile.className).toContain("duration-200")
    expect(container.querySelectorAll(".s02-list-in").length).toBeGreaterThanOrEqual(2)
    expect(container.querySelectorAll('[data-motion="roll"]').length).toBeGreaterThanOrEqual(4)
  })
})
