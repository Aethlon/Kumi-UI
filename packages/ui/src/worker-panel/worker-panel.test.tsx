import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WorkerPanel } from "./worker-panel"
import { workerPanelVariants } from "./worker-panel.variants"
import Example from "./examples/worker-panel"

const WORKER = {
  name: "Builder",
  role: "Implementation",
  status: "running" as const,
  task: { title: "Wire the theme toggles", progress: 62, elapsed: "03:12" },
  capabilities: ["TypeScript"],
}

describe("WorkerPanel", () => {
  it("renders the current task, progress and capability badges", () => {
    const { container } = render(<WorkerPanel worker={WORKER} />)
    const root = container.querySelector('[data-slot="worker-panel"]')
    expect(root?.getAttribute("data-status")).toBe("running")
    expect(screen.getByText("Wire the theme toggles")).toBeTruthy()
    expect(screen.getByText("62%")).toBeTruthy()
    expect(screen.getByText("TypeScript")).toBeTruthy()
  })

  it("toggles pause internally and reports the change", () => {
    const onPausedChange = vi.fn()
    render(<WorkerPanel worker={WORKER} onPausedChange={onPausedChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(onPausedChange).toHaveBeenCalledWith(true)
    expect(screen.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed")).toBe(
      "true",
    )
    expect(screen.getByText("Paused")).toBeTruthy()
  })

  it("shows the ready state with an assign action when there is no task", () => {
    const onAssignTask = vi.fn()
    render(<WorkerPanel worker={{ name: "Reviewer" }} onAssignTask={onAssignTask} />)
    expect(screen.getByText(/No current task/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Assign task" }))
    expect(onAssignTask).toHaveBeenCalled()
  })

  it("exposes token-only variants", () => {
    expect(workerPanelVariants({ variant: "quiet" })).toContain("border-transparent")
  })

  it("animates the pause state and keeps progress on an eased fill", () => {
    const { container } = render(<WorkerPanel worker={WORKER} />)
    expect(container.querySelector('[data-slot="worker-panel"]')?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-slot="progress"]')?.className).toContain("duration-500")

    fireEvent.click(screen.getByRole("button", { name: "Pause" }))

    expect(container.querySelector('[data-slot="worker-panel"]')?.getAttribute("data-status")).toBe("paused")
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Resume" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed")).toBe("true")
  })
})

describe("WorkerPanelExample", () => {
  it("pauses from the example readout", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Pause" }))
    expect(screen.getByText(/Builder · paused/)).toBeTruthy()
  })
})
