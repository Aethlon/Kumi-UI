import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PlanViewer } from "./plan-viewer"
import Example from "./examples/plan-viewer"

const STEPS = [
  { title: "Audit routes", state: "done" as const },
  { title: "Merge panels", state: "running" as const },
  { title: "Redirect URLs", state: "pending" as const },
]

describe("PlanViewer", () => {
  it("renders steps, telemetry and the progress meter", () => {
    const { container } = render(<PlanViewer steps={STEPS} />)
    expect(container.querySelector('[data-slot="plan-viewer"]')).toBeTruthy()
    expect(screen.getByText("Audit routes")).toBeTruthy()
    expect(screen.getByText("1/3")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-label")).toContain("33%")
  })

  it("stages the step list entrance", () => {
    const { container } = render(<PlanViewer steps={STEPS} />)
    expect(container.querySelector("ol")?.className).toContain("s02-list-in")
  })

  it("approves, announces the verdict and undoes", () => {
    const onApprove = vi.fn()
    const { container } = render(<PlanViewer steps={STEPS} onApprove={onApprove} />)

    fireEvent.click(screen.getByRole("button", { name: /Approve plan/ }))
    expect(onApprove).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[data-slot="agent-status-pill"][data-status="done"]')).toBeTruthy()
    expect(container.querySelector('[data-approval="approved"]')).toBeTruthy()
    expect(screen.getByText("Signed")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Undo/ }))
    expect(screen.getByRole("button", { name: /Approve plan/ })).toBeTruthy()
    expect(container.querySelector('[data-approval="pending"]')).toBeTruthy()
  })

  it("renders the interactive example", () => {
    render(<Example />)
    expect(screen.getByText("NO SIGN-OFF YET")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Approve plan/ }))
    expect(screen.getByText("APPROVALS / 1")).toBeTruthy()
  })
})
