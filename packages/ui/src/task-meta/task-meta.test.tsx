import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TaskMeta } from "./task-meta"
import Example from "./examples/task-meta"

describe("task-meta", () => {
  it("renders only the fields it is given, in dotmatrix values", () => {
    render(<TaskMeta taskId="T-1042" assignee="atlas" due="Fri 17:00" />)
    expect(screen.getByText("T-1042")).toBeTruthy()
    expect(screen.getByText("atlas")).toBeTruthy()
    expect(screen.getByText("Fri 17:00")).toBeTruthy()
    expect(screen.queryByText("Priority")).toBeNull()
    expect(screen.queryByText("Created")).toBeNull()
  })

  it("appends extra items after the structured fields", () => {
    render(
      <TaskMeta taskId="T-1" items={[{ label: "Estimate", value: "2h" }]} />,
    )
    expect(screen.getByText("Estimate")).toBeTruthy()
    expect(screen.getByText("2h")).toBeTruthy()
  })

  it("collapses to a muted line when given nothing", () => {
    render(<TaskMeta />)
    expect(screen.getByText("No metadata")).toBeTruthy()
  })

  it("example renders the full and minimal variants", () => {
    render(<Example />)
    expect(screen.getAllByText("ID")).toHaveLength(2)
    expect(screen.getAllByText("T-1043")).toHaveLength(1)
  })
})
