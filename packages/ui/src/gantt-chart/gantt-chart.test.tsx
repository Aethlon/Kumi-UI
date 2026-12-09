/* Smoke test: renders the canonical example from ./examples in jsdom, checks
   that its aria references resolve, and pins the Gantt contract that matters —
   a hidden table per task, buttons (not fake progressbars) per bar, and day
   indexes when no dates are supplied. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { GanttChart } from "./gantt-chart"
import Example from "./examples/gantt-chart"

const Story = () => <Example />

describe("gantt-chart", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("summarises the schedule and renders one hidden table row per task", () => {
    const { container } = render(<Story />)
    const figure = container.querySelector("figure")
    expect(figure).toBeTruthy()
    expect(figure?.getAttribute("aria-label")).toMatch(/5 tasks/)
    expect(container.querySelectorAll("table tbody tr")).toHaveLength(5)
    expect(container.textContent).toContain("Launch (milestone)")
  })

  it("exposes bars as buttons, never as progressbars", () => {
    const { container } = render(<Story />)
    expect(container.querySelectorAll("button")).toHaveLength(5)
    expect(container.querySelectorAll('[role="progressbar"]')).toHaveLength(0)
  })

  it("accepts day indexes, durations, milestones and dependencies", () => {
    const { container } = render(
      <GanttChart
        tasks={[
          { label: "Spike", start: 0, duration: 4, progress: 50, status: "on-track" },
          { label: "Ship", start: 5, duration: 2, dependencies: ["Spike"] },
          { label: "Go", start: 9, milestone: true },
        ]}
      />,
    )
    expect(container.querySelectorAll("table tbody tr")).toHaveLength(3)
    expect(container.textContent).toContain("Day 1")
    expect(container.textContent).toContain("Spike")
  })
})
