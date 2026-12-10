import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SupervisorPanel } from "./supervisor-panel"
import { supervisorPanelVariants } from "./supervisor-panel.variants"
import Example from "./examples/supervisor-panel"

const APPROVALS = [
  { id: "a1", title: "Deploy preview to staging", requester: "Builder", detail: "2 files" },
  { id: "a2", title: "Merge PR #214", requester: "Reviewer" },
]

describe("SupervisorPanel", () => {
  it("summarises workers and pending approvals in text", () => {
    const { container } = render(
      <SupervisorPanel
        workers={[
          { id: "w1", name: "Builder", status: "running", task: "settings.tsx" },
          { id: "w2", name: "Reviewer", status: "failed" },
        ]}
        approvals={APPROVALS}
      />,
    )
    expect(container.querySelector('[data-slot="supervisor-panel"]')).toBeTruthy()
    expect(screen.getByText("2 to review")).toBeTruthy()
    expect(screen.getByText("Deploy preview to staging")).toBeTruthy()
    expect(screen.getByLabelText("2 pending approvals")).toBeTruthy()
  })

  it("fires approve and reject with the approval object", () => {
    const onApprove = vi.fn()
    const onReject = vi.fn()
    render(
      <SupervisorPanel approvals={APPROVALS} onApprove={onApprove} onReject={onReject} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Approve Merge PR #214" }))
    fireEvent.click(screen.getByRole("button", { name: "Reject Deploy preview to staging" }))
    expect(onApprove).toHaveBeenCalledWith(APPROVALS[1])
    expect(onReject).toHaveBeenCalledWith(APPROVALS[0])
  })

  it("dismisses approvals locally when no decision callbacks are given", () => {
    render(<SupervisorPanel approvals={APPROVALS} />)
    fireEvent.click(screen.getByRole("button", { name: "Approve Deploy preview to staging" }))
    expect(screen.queryByText("Deploy preview to staging")).toBeNull()
    expect(screen.getByText("Merge PR #214")).toBeTruthy()
  })

  it("shows the caught-up state with an empty queue", () => {
    render(<SupervisorPanel approvals={[]} />)
    expect(screen.getByText(/All caught up/)).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(supervisorPanelVariants({ variant: "quiet" })).toContain("border-transparent")
  })
})

describe("SupervisorPanelExample", () => {
  it("removes an approval when approved from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Approve Deploy preview to staging" }))
    expect(screen.queryByText("Deploy preview to staging")).toBeNull()
    expect(screen.getByText(/Approved · Deploy preview to staging/)).toBeTruthy()
  })
})
