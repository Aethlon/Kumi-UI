import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LaunchPlan } from "./launch-plan"
import type { LaunchPlanGroup } from "./launch-plan.types"

const GROUPS: LaunchPlanGroup[] = [
  {
    id: "design",
    label: "Design",
    tone: "emerald",
    tasks: [
      {
        id: "t1",
        title: "Usage export",
        detail: "CSV and API",
        owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" },
        status: "blocked",
        priority: "medium",
        progress: [1, 3, 2, 5],
        due: "Jul 25",
      },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    tone: "violet",
    tasks: [
      {
        id: "t2",
        title: "Landing page",
        owner: { name: "Amara Okafor", email: "amara@acme.com" },
        status: "done",
        priority: "high",
        progress: [2, 4, 9],
        due: "Jul 4",
      },
    ],
  },
]

describe("LaunchPlan", () => {
  it("renders groups, tasks, owners and status pills", () => {
    render(<LaunchPlan title="Q3 launch plan" groups={GROUPS} />)
    expect(screen.getAllByText("Design").length).toBeGreaterThan(0)
    expect(screen.getByText("Usage export")).toBeTruthy()
    expect(screen.getByText("Marco Diaz")).toBeTruthy()
    expect(screen.getByText("Blocked")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Jul 25")).toBeTruthy()
  })

  it("filters tasks by search", () => {
    render(<LaunchPlan groups={GROUPS} />)
    fireEvent.change(screen.getByLabelText("Search tasks"), { target: { value: "landing" } })
    expect(screen.getByText("Landing page")).toBeTruthy()
    expect(screen.queryByText("Usage export")).toBeNull()
  })

  it("filters groups by team select", () => {
    render(<LaunchPlan groups={GROUPS} />)
    fireEvent.change(screen.getByLabelText("Team"), { target: { value: "engineering" } })
    expect(screen.queryByText("Usage export")).toBeNull()
    expect(screen.getByText("Landing page")).toBeTruthy()
  })

  it("fires onOpen from the row button", () => {
    const onOpen = vi.fn()
    render(<LaunchPlan groups={GROUPS} onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: "Open Usage export" }))
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }))
  })

  it("shows an empty state when nothing matches", () => {
    render(<LaunchPlan groups={GROUPS} />)
    fireEvent.change(screen.getByLabelText("Search tasks"), { target: { value: "zzz-no-match" } })
    expect(screen.getByText("No tasks match")).toBeTruthy()
  })

  it("cycles status on pill click and reports onTasksChange", () => {
    const onTasksChange = vi.fn()
    render(<LaunchPlan groups={GROUPS} onTasksChange={onTasksChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Status Done/i }))
    const next = onTasksChange.mock.calls.at(-1)[0]
    expect(next[1].tasks[0].status).toBe("blocked")
  })

  it("moves a task to another group on drop", () => {
    const onTasksChange = vi.fn()
    const { container } = render(<LaunchPlan groups={GROUPS} onTasksChange={onTasksChange} />)
    const dataTransfer = {
      setData: vi.fn(),
      getData: vi.fn(() => "t1"),
      effectAllowed: "",
      dropEffect: "",
    }
    const row = container.querySelector('[data-task-id="t1"]')!
    fireEvent.dragStart(row, { dataTransfer })
    const target = container.querySelector('[data-group-id="engineering"]')!
    fireEvent.dragOver(target, { dataTransfer })
    fireEvent.drop(target, { dataTransfer })
    const next = onTasksChange.mock.calls.at(-1)[0]
    expect(next.find((g: { id: string }) => g.id === "engineering").tasks.some((t: { id: string }) => t.id === "t1")).toBe(true)
    expect(next.find((g: { id: string }) => g.id === "design").tasks.length).toBe(0)
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LaunchPlan groups={GROUPS} />)
    expect(container.querySelector('[data-slot="launch-plan"]')).toBeTruthy()
  })
})
