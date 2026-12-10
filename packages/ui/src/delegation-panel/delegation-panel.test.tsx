import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DelegationPanel } from "./delegation-panel"
import Example from "./examples/delegation-panel"

const tasks = [
  { id: "d1", title: "Migrate files", assignee: "scout", status: "running" as const, progress: 60 },
  { id: "d2", title: "Rotate keys", assignee: "relay", status: "done" as const },
]

describe("delegation-panel", () => {
  it("renders assignees, written statuses, counts, and a running bar", () => {
    render(<DelegationPanel title="Delegated" from="Atlas" tasks={tasks} />)
    expect(screen.getByText("delegated by Atlas")).toBeTruthy()
    expect(screen.getByText("1/2 done")).toBeTruthy()
    expect(screen.getByText("running")).toBeTruthy()
    expect(screen.getByText("done")).toBeTruthy()
    expect(screen.getByText("scout")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("60")
  })

  it("clamps progress and only bars running tasks", () => {
    render(
      <DelegationPanel
        tasks={[
          { id: "d1", title: "Overrun", assignee: "a", status: "running", progress: 140 },
          { id: "d2", title: "Half", assignee: "b", status: "queued", progress: 50 },
        ]}
      />,
    )
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100")
    expect(screen.getAllByRole("progressbar")).toHaveLength(1)
  })

  it("shows an empty state when nothing is delegated", () => {
    render(<DelegationPanel tasks={[]} />)
    expect(screen.getByText("Nothing delegated yet.")).toBeTruthy()
    expect(screen.getByText("0/0 done")).toBeTruthy()
  })

  it("example: selecting a task reports its id", () => {
    const onSelect = vi.fn()
    render(<DelegationPanel tasks={tasks} onSelectTask={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Migrate files" }))
    expect(onSelect).toHaveBeenCalledWith("d1")
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Rotate API keys" }))
    expect(screen.getByText("selected: d3")).toBeTruthy()
  })

  it("animates status changes: badge dot, progress enter and done count pop", () => {
    const { container, rerender } = render(<DelegationPanel tasks={tasks} onSelectTask={() => {}} />)
    const list = container.querySelector("ul") as HTMLElement
    expect(list.className).toContain("s02-list-in")

    const row = container.querySelector('[data-slot="delegation-row"]') as HTMLElement
    expect(row.getAttribute("data-status")).toBe("running")
    expect(row.className).toContain("focus-within:bg-muted/50")
    expect(row.querySelector(".s02-breathe")).toBeTruthy()
    expect(row.querySelector("[class*='s02-item-in']")).toBeTruthy()

    const button = screen.getByRole("button", { name: "Migrate files" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.99]")

    rerender(
      <DelegationPanel
        tasks={[{ id: "d1", title: "Migrate files", assignee: "scout", status: "done" }]}
        onSelectTask={() => {}}
      />,
    )
    expect(container.querySelector('[data-slot="delegation-row"]')?.getAttribute("data-status")).toBe("done")
    expect(screen.queryByRole("progressbar")).toBeNull()
  })
})
