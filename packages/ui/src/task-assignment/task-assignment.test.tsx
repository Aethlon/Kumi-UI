import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskAssignment } from "./task-assignment"
import { taskAssignmentVariants } from "./task-assignment.variants"
import Example from "./examples/task-assignment"

const ASSIGNEES = [
  { id: "builder", name: "Builder", role: "Implementation", availability: "available" as const, load: 1 },
  { id: "reviewer", name: "Reviewer", role: "Validation", availability: "available" as const, load: 0 },
  { id: "archivist", name: "Archivist", availability: "offline" as const },
]

describe("TaskAssignment", () => {
  it("renders the current assignee with avatar fallback and availability", () => {
    const { container } = render(
      <TaskAssignment
        taskTitle="Wire the theme toggles"
        taskId="#T-482"
        assignees={ASSIGNEES}
        defaultValue="builder"
      />,
    )
    expect(container.querySelector('[data-slot="task-assignment"]')).toBeTruthy()
    expect(screen.getByText("Wire the theme toggles")).toBeTruthy()
    expect(screen.getByText("#T-482")).toBeTruthy()
    expect(screen.getByText("Available")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Assign to Builder" }).getAttribute("aria-pressed")).toBe(
      "true",
    )
  })

  it("reports picks and unassign through onValueChange", () => {
    const onValueChange = vi.fn()
    render(
      <TaskAssignment assignees={ASSIGNEES} defaultValue="builder" onValueChange={onValueChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Assign to Reviewer" }))
    expect(onValueChange).toHaveBeenCalledWith("reviewer", ASSIGNEES[1])
    fireEvent.click(screen.getByRole("button", { name: "Unassign task" }))
    expect(onValueChange).toHaveBeenCalledWith(null, undefined)
  })

  it("disables offline assignees", () => {
    render(<TaskAssignment assignees={ASSIGNEES} />)
    expect(
      (screen.getByRole("button", { name: "Assign to Archivist" }) as HTMLButtonElement).disabled,
    ).toBe(true)
    expect(screen.getByText("Unassigned")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(taskAssignmentVariants({ variant: "quiet" })).toContain("border-transparent")
    expect(taskAssignmentVariants({ size: "sm" })).toContain("gap-2.5")
  })

  it("moves the selection with a check pop and staggers the options", () => {
    const { container } = render(<TaskAssignment assignees={ASSIGNEES} defaultValue="builder" />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    const builder = screen.getByRole("button", { name: "Assign to Builder" })
    expect(builder.getAttribute("aria-pressed")).toBe("true")
    expect(builder.querySelector(".s02-check-pop")).toBeTruthy()
    expect(builder.className).toContain("active:scale-[0.99]")
    fireEvent.click(screen.getByRole("button", { name: "Assign to Reviewer" }))
    expect(
      screen.getByRole("button", { name: "Assign to Reviewer" }).querySelector(".s02-check-pop"),
    ).toBeTruthy()
    expect(builder.getAttribute("aria-pressed")).toBe("false")
  })
})

describe("TaskAssignmentExample", () => {
  it("auto-assigns the idle worker from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Auto-assign idle worker" }))
    expect(screen.getByText(/Assigned · Reviewer/)).toBeTruthy()
  })
})
