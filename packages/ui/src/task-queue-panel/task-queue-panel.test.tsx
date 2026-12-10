import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskQueuePanel } from "./task-queue-panel"
import { taskQueuePanelVariants } from "./task-queue-panel.variants"
import Example from "./examples/task-queue-panel"

const TASKS = [
  { id: "t1", title: "Wire the theme toggles", priority: "high" as const, assignee: "Builder", wait: "02:14" },
  { id: "t2", title: "Map the call graph", priority: "normal" as const },
  { id: "t3", title: "Archive stale branches", priority: "low" as const },
]

describe("TaskQueuePanel", () => {
  it("renders queued tasks with priorities and the count badge", () => {
    const { container } = render(<TaskQueuePanel tasks={TASKS} />)
    expect(container.querySelector('[data-slot="task-queue-panel"]')).toBeTruthy()
    expect(screen.getByText("Wire the theme toggles")).toBeTruthy()
    expect(screen.getByText("High")).toBeTruthy()
    expect(screen.getByLabelText("3 tasks queued")).toBeTruthy()
    expect(screen.getByText("Assigned to Builder")).toBeTruthy()
  })

  it("reports removal through onRemove", () => {
    const onRemove = vi.fn()
    render(<TaskQueuePanel tasks={TASKS} onRemove={onRemove} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove Map the call graph" }))
    expect(onRemove).toHaveBeenCalledWith(TASKS[1])
  })

  it("removes rows locally when uncontrolled", () => {
    render(<TaskQueuePanel tasks={TASKS} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove Wire the theme toggles" }))
    expect(screen.queryByText("Wire the theme toggles")).toBeNull()
    expect(screen.getByLabelText("2 tasks queued")).toBeTruthy()
  })

  it("shows the empty state with no tasks", () => {
    render(<TaskQueuePanel tasks={[]} />)
    expect(screen.getByText("Queue is empty")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(taskQueuePanelVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

describe("TaskQueuePanelExample", () => {
  it("removes a task from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Remove Archive stale branches" }))
    expect(screen.queryByText("Archive stale branches")).toBeNull()
    expect(screen.getByText(/2 queued/)).toBeTruthy()
  })
})
