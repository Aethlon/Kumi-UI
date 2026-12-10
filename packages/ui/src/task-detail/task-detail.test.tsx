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

  it("tweens the status pill instead of snapping", () => {
    const { container } = render(<TaskDetail title="Task" status="doing" />)
    const pill = container.querySelector("[data-status]")
    expect(pill?.getAttribute("data-status")).toBe("doing")
    expect(pill?.className).toContain("motion-safe:animate-")
    expect(pill?.className).toContain("motion-reduce:animate-none")
    expect(container.querySelector('[aria-live="polite"]')).toBeTruthy()
  })

  it("reveals meta and actions by open state, not by mount", () => {
    const { container, rerender } = render(<TaskDetail title="Task" />)
    expect(container.querySelector('[data-reveal="open"]')).toBeNull()
    rerender(<TaskDetail title="Task" meta={<span>meta</span>} primaryActionLabel="Go" onPrimaryAction={() => {}} />)
    const reveals = container.querySelectorAll("[data-reveal]")
    expect([...reveals].map((node) => node.getAttribute("data-reveal"))).toEqual(["open", "open"])
    const primary = screen.getByRole("button", { name: "Go" })
    expect(primary.className).toContain("min-h-11")
    expect(primary.className).toContain("active:scale-[0.98]")
  })

  it("example: marking done flips the status pill and action label", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="reduced"]')).toBeTruthy()
    expect(screen.getByText("Doing")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark done" }))
    expect(screen.getByText("Done")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Reopen task" })).toBeTruthy()
  })
})
