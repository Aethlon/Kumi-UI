import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskListPro } from "./task-list-pro"
import Example from "./examples/task-list-pro"

const tasks = [
  { id: "t1", title: "Rotate API keys", priority: "urgent" as const, assignee: "Atlas Relay" },
  { id: "t2", title: "Draft notes", priority: "low" as const, done: true },
]

describe("task-list-pro", () => {
  it("renders priority words, assignee initials, and the done count", () => {
    render(<TaskListPro title="Today" tasks={tasks} />)
    expect(screen.getByText("urgent")).toBeTruthy()
    expect(screen.getByText("AR")).toBeTruthy()
    expect(screen.getByLabelText("Assigned to Atlas Relay")).toBeTruthy()
    expect(screen.getByText("1/2 done")).toBeTruthy()
  })

  it("shows an empty state when there are no tasks", () => {
    render(<TaskListPro tasks={[]} />)
    expect(screen.getByText("No tasks.")).toBeTruthy()
  })

  it("reports toggles and selection", () => {
    const onToggle = vi.fn()
    const onSelect = vi.fn()
    render(
      <TaskListPro tasks={tasks} onToggle={onToggle} onSelect={onSelect} selectedId="t2" />,
    )
    fireEvent.click(screen.getByRole("checkbox", { name: "Rotate API keys" }))
    expect(onToggle).toHaveBeenCalledWith("t1", true)
    fireEvent.click(screen.getByRole("button", { name: "Rotate API keys" }))
    expect(onSelect).toHaveBeenCalledWith("t1")
    expect(
      screen.getByRole("button", { name: "Draft notes" }).getAttribute("aria-current"),
    ).toBe("true")
  })

  it("example: toggling updates the done count and selecting reports the title", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("1/4 done")).toBeTruthy()
    expect(screen.getByText("selected: Fix flaky checkout test")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Fix flaky checkout test" }))
    expect(screen.getByText("2/4 done")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Rotate API keys" }))
    expect(screen.getByText("selected: Rotate API keys")).toBeTruthy()
  })

  it("rolls the done count and stages the rows on mount", () => {
    const { container, rerender } = render(<TaskListPro title="Today" tasks={tasks} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const roll = container.querySelector('[aria-live="polite"] span')
    expect(roll?.className).toContain("motion-safe:animate-")
    expect(roll?.className).toContain("motion-reduce:animate-none")
    expect(roll?.textContent).toBe("1/2 done")

    rerender(<TaskListPro title="Today" tasks={tasks.map((task) => ({ ...task, done: true }))} />)
    expect(container.querySelector('[aria-live="polite"] span')?.textContent).toBe("2/2 done")
  })

  it("marks the selected row and gives touch targets room", () => {
    const { container } = render(
      <TaskListPro tasks={tasks} onToggle={() => {}} onSelect={() => {}} selectedId="t2" />,
    )
    const selected = container.querySelector('[data-selected="true"]')
    expect(selected?.getAttribute("data-slot")).toBe("task-list-pro-row")
    expect(selected?.className).toContain("shadow-[inset_2px_0_0_var(--brand)]")
    expect(selected?.className).toContain("motion-reduce:transition-none")
    expect(screen.getByRole("checkbox", { name: "Rotate API keys" }).className).toContain(
      "after:-inset-3.5",
    )
    expect(screen.getByRole("button", { name: "Draft notes" }).className).toContain("min-h-11")
  })
})
