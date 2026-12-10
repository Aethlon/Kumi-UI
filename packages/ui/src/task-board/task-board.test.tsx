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
    const total = document.querySelector('[aria-live="polite"]')
    expect(total?.textContent?.replace(/\s+/g, " ").trim()).toBe("1 tasks")
  })

  it("shows an empty well for a column without tasks", () => {
    render(<TaskBoard columns={columns} />)
    expect(screen.getByText("No tasks")).toBeTruthy()
  })

  it("is view-only: no draggable cards and no move controls", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[draggable='true']")).toBeNull()
    expect(screen.queryByRole("button")).toBeNull()
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
  })

  it("stages column entrance and rolls the counters on change", () => {
    const { container, rerender } = render(<TaskBoard columns={columns} />)
    const grid = container.querySelector('[data-slot="task-board-grid"]')
    expect(grid?.className).toContain("s02-list-in")
    const total = container.querySelector('[aria-live="polite"] span')
    expect(total?.className).toContain("motion-safe:animate-")
    expect(total?.className).toContain("motion-reduce:animate-none")

    rerender(<TaskBoard columns={[{ ...columns[0], tasks: [...columns[0].tasks, { id: "t2", title: "Second" }] }, columns[1]]} />)
    expect(container.querySelector('[data-slot="task-board-column"]')?.getAttribute("data-count")).toBe("2")
    expect(container.querySelector('[aria-live="polite"] span')?.textContent).toBe("2 tasks")
  })

  it("keeps content rendered while motion is collapsed", () => {
    const { container } = render(<TaskBoard columns={columns} />)
    // Every animated node is a plain element whose final state is the rendered
    // content itself, so reduced motion only needs to remove the animation.
    for (const node of container.querySelectorAll(".s02-list-in, .s02-list-in > *")) {
      expect(node.textContent?.length ?? 0).toBeGreaterThan(0)
    }
  })
})
