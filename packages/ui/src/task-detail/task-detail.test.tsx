import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Button } from "../button/button"
import { TaskDetail } from "./task-detail"
import Example from "./examples/task-detail"

describe("task-detail", () => {
  it("renders title, id, description, status, and the meta slot", () => {
    render(
      <TaskDetail
        title="Rotate API keys"
        taskId="T-1042"
        description="Regenerate the production keys."
        status="doing"
        meta={<span>atlas · Fri 17:00</span>}
      />,
    )
    expect(screen.getByText("Rotate API keys")).toBeTruthy()
    expect(screen.getByText("T-1042")).toBeTruthy()
    expect(screen.getByText("Regenerate the production keys.")).toBeTruthy()
    expect(screen.getByText("Doing")).toBeTruthy()
    expect(screen.getByText("atlas · Fri 17:00")).toBeTruthy()
  })

  it("renders custom actions instead of the built-in primary action", () => {
    const onSave = vi.fn()
    render(
      <TaskDetail
        title="Task"
        primaryActionLabel="Should not render"
        actions={<Button onClick={onSave}>Save draft</Button>}
      />,
    )
    expect(screen.queryByText("Should not render")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Save draft" }))
    expect(onSave).toHaveBeenCalledTimes(1)
  })

  it("fires the built-in primary action", () => {
    const onPrimaryAction = vi.fn()
    render(
      <TaskDetail title="Task" primaryActionLabel="Mark done" onPrimaryAction={onPrimaryAction} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }))
    expect(onPrimaryAction).toHaveBeenCalledTimes(1)
  })

  it("example: marking done flips the status pill and action label", () => {
    render(<Example />)
    expect(screen.getByText("Doing")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }))
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reopen task" })).toBeTruthy()
  })
})
