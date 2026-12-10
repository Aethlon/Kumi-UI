import { fireEvent, render, screen, waitFor } from "@testing-library/react"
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

  it("stages rows in and rolls the queued count", () => {
    const { container } = render(<TaskQueuePanel tasks={TASKS} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    const roll = screen.getByLabelText("3 tasks queued").querySelector("span")
    expect(roll?.className).toContain("motion-safe:animate-")
    expect(roll?.className).toContain("motion-reduce:animate-none")
    expect(screen.getByRole("button", { name: "Remove Map the call graph" }).className).toContain(
      "min-h-11",
    )
  })

  it("stages a row out before unmounting it", async () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    })) as unknown as typeof window.matchMedia
    try {
      render(<TaskQueuePanel tasks={TASKS} />)
      fireEvent.click(screen.getByRole("button", { name: "Remove Map the call graph" }))
      const leaving = document.querySelector('[data-leaving="true"]')
      expect(leaving).toBeTruthy()
      expect(leaving?.getAttribute("aria-hidden")).toBe("true")
      expect(leaving?.hasAttribute("inert")).toBe(true)
      expect(leaving?.className).toContain("opacity-0")
      expect(screen.getByLabelText("2 tasks queued")).toBeTruthy()
      await waitFor(() => expect(document.querySelector('[data-leaving="true"]')).toBeNull())
    } finally {
      window.matchMedia = original
    }
  })
})

describe("TaskQueuePanelExample", () => {
  it("removes a task from the example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove Archive stale branches" }))
    expect(screen.queryByText("Archive stale branches")).toBeNull()
    expect(screen.getByText(/2 queued/)).toBeTruthy()
  })
})
