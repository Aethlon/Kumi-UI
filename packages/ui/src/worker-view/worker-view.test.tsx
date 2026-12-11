import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { WorkerView } from "./worker-view"
import Example from "./examples/worker-view"

const workers = [
  { id: "w-1", name: "worker-1", role: "emails", status: "busy" as const, load: 64, tasks: 3 },
  { id: "w-3", name: "worker-3", role: "exports", status: "offline" as const, load: 0, tasks: 0 },
]

describe("WorkerView", () => {
  it("renders name, load, tasks and status", () => {
    const { container } = render(<WorkerView workers={workers} />)
    expect(container.querySelector('[data-slot="worker-view"]')).toBeTruthy()
    expect(screen.getByText("worker-1")).toBeTruthy()
    expect(screen.getByText("LOAD 64%")).toBeTruthy()
    expect(screen.getByText("3 TASKS")).toBeTruthy()
    expect(screen.getByText("Busy")).toBeTruthy()
    expect(screen.getByText("Offline")).toBeTruthy()
    expect(screen.getByText("1/2 ONLINE")).toBeTruthy()
  })

  it("clamps load into 0–100", () => {
    render(<WorkerView workers={[{ id: "w-9", name: "worker-9", load: 140 }]} />)
    expect(screen.getByText("LOAD 100%")).toBeTruthy()
  })

  it("shows an empty state", () => {
    render(<WorkerView workers={[]} />)
    expect(screen.getByText("No workers")).toBeTruthy()
  })

  it("staggers the fleet on mount and pulses only the busy dot", () => {
    const { container, rerender } = render(<WorkerView workers={workers} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const busy = container.querySelector('[data-worker="w-1"]')
    expect(busy?.getAttribute("data-status")).toBe("busy")
    expect(busy?.querySelector('[aria-hidden="true"]')?.className).toContain("animate-pulse")
    const offline = container.querySelector('[data-worker="w-3"]')
    expect(offline?.getAttribute("data-status")).toBe("offline")
    expect(offline?.querySelector('[aria-hidden="true"]')?.className).not.toContain("animate-pulse")
    expect(container.querySelector('[data-slot="progress-indicator"]')).toBeTruthy()

    rerender(<WorkerView workers={[{ ...workers[0], status: "idle" as const, load: 10 }]} />)
    expect(screen.getByText("Idle")).toBeTruthy()
    expect(screen.getByText("LOAD 10%")).toBeTruthy()
    expect(screen.getByText("1/1 ONLINE")).toBeTruthy()
  })

  it("example assigns a task and raises load", () => {
    render(<Example />)
    expect(screen.getByText("LOAD 22%")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Assign task to worker-2" }))
    expect(screen.getByText("LOAD 40%")).toBeTruthy()
    expect(screen.getByText("2 TASKS")).toBeTruthy()
  })
})
