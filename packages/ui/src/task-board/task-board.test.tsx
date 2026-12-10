import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TaskBoard } from "./task-board"
import Example from "./examples/task-board"

const columns = [
  {
    id: "backlog",
    title: "Backlog",
    tasks: [{ id: "t1", title: "Audit limits", meta: "T-1042", assignee: "atlas" }],
  },
  { id: "review", title: "Review", tasks: [] },
]

describe("task-board", () => {
  it("renders columns, counts, and card meta", () => {
    render(<TaskBoard title="Release" columns={columns} />)
    expect(screen.getByText("Audit limits")).toBeTruthy()
    expect(screen.getByText("T-1042")).toBeTruthy()
    expect(screen.getByText("atlas")).toBeTruthy()
    expect(screen.getByLabelText("1 tasks in Backlog")).toBeTruthy()
    expect(screen.getByText("1 tasks")).toBeTruthy()
  })

  it("shows an empty well for a column without tasks", () => {
    render(<TaskBoard columns={columns} />)
    expect(screen.getByText("No tasks")).toBeTruthy()
  })

  it("is view-only: no draggable cards and no move controls", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[draggable='true']")).toBeNull()
    expect(screen.queryByRole("button")).toBeNull()
  })
})
