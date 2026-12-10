import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TaskChecklist } from "./task-checklist"
import Example from "./examples/task-checklist"

const steps = [
  { label: "Explore repo", state: "done" as const, detail: "0.8s" },
  { label: "Write plan", state: "running" as const },
  { label: "Patch files", state: "blocked" as const },
  { label: "Review", state: "pending" as const },
]

describe("task-checklist", () => {
  it("renders states, the count badge and the labelled progress bar", () => {
    render(<TaskChecklist steps={steps} />)
    expect(screen.getByText("Explore repo")).toBeTruthy()
    expect(screen.getByText("1 / 4")).toBeTruthy()
    expect(screen.getByLabelText("Write plan running")).toBeTruthy()
    expect(screen.getByText("Patch files blocked")).toBeTruthy()
    expect(screen.getByLabelText("Execution plan: 1 of 4 steps done")).toBeTruthy()
  })

  it("reports toggles and moves the progress fill on rerender", () => {
    const onStepToggle = vi.fn()
    const { rerender } = render(<TaskChecklist steps={steps} onStepToggle={onStepToggle} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "Review" }))
    expect(onStepToggle).toHaveBeenCalledWith(3, true)

    rerender(<TaskChecklist steps={[{ ...steps[0] }, { ...steps[1] }, { ...steps[2] }, { ...steps[3], state: "done" }]} onStepToggle={onStepToggle} />)
    expect(screen.getByText("2 / 4")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50")
  })

  it("keeps read-only boxes disabled but fully legible without a handler", () => {
    render(<TaskChecklist steps={steps} />)
    const box = screen.getByRole("checkbox", { name: "Review" }) as HTMLButtonElement
    expect(box.hasAttribute("data-disabled")).toBe(true)
    expect(box.className).toContain("disabled:opacity-100")
    expect(box.className).toContain("after:-inset-3.5")
  })

  it("stages rows and rolls counters with reduced-motion fallbacks", () => {
    const { container } = render(<TaskChecklist steps={steps} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-step-state="running"]')).toBeTruthy()
    const roll = screen.getByText("1 / 4")
    expect(roll.className).toContain("motion-safe:animate-")
    expect(roll.className).toContain("motion-reduce:animate-none")
  })

  it("example: toggling a done step flips it back to pending", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("2 / 5")).toBeTruthy()
    fireEvent.click(screen.getByRole("checkbox", { name: "Explore repository" }))
    expect(screen.getByText("1 / 5")).toBeTruthy()
    expect(screen.getByRole("checkbox", { name: "Explore repository" }).getAttribute("aria-checked")).toBe("false")
  })
})
