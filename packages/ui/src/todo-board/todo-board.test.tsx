import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TodoBoard } from "./todo-board"
import Example from "./examples/todo-board"

const tasks = [
  { id: "t1", title: "Draft notes", column: "todo" as const },
  { id: "t2", title: "Ship it", column: "done" as const },
]

describe("todo-board", () => {
  it("renders the three columns with counts", () => {
    render(<TodoBoard title="Sprint" tasks={tasks} />)
    expect(screen.getByText("To do")).toBeTruthy()
    expect(screen.getByText("Doing")).toBeTruthy()
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByText("Draft notes")).toBeTruthy()
    expect(screen.getByLabelText("1 tasks in To do")).toBeTruthy()
    expect(screen.getByLabelText("0 tasks in Doing")).toBeTruthy()
  })

  it("reports checkbox flips and stays read-only without a handler", () => {
    const onToggle = vi.fn()
    const { unmount } = render(<TodoBoard tasks={tasks} onToggle={onToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Draft notes" }))
    expect(onToggle).toHaveBeenCalledWith("t1", true)
    unmount()
    render(<TodoBoard tasks={tasks} />)
    expect(
      screen.getByRole("checkbox", { name: "Draft notes" }).hasAttribute("data-disabled"),
    ).toBe(true)
  })

  it("example: checking a task moves it to Done and updates counts", () => {
    render(<Example />)
    expect(screen.getByLabelText("2 tasks in To do")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Draft release notes" }))
    expect(screen.getByLabelText("1 tasks in To do")).toBeTruthy()
    expect(screen.getByLabelText("2 tasks in Done")).toBeTruthy()
  })
})
