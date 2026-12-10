import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ActivityPanel } from "./activity-panel"
import { activityPanelVariants } from "./activity-panel.variants"
import Example from "./examples/activity-panel"

const ITEMS = [
  { id: "1", kind: "mention" as const, actor: "Maya", action: "mentioned you", time: "08:42", unread: true },
  { id: "2", kind: "failure" as const, actor: "Deploy bot", action: "failed rollout", time: "08:17" },
  { id: "3", kind: "success" as const, actor: "CI", action: "passed checks", time: "07:58" },
]

describe("ActivityPanel", () => {
  it("filters to mentions and failures only", () => {
    render(<ActivityPanel items={ITEMS} />)
    expect(screen.getByText("3 EVENTS")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mentions" }))
    expect(screen.queryByText(/passed checks/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Failures" }))
    expect(screen.getByText(/failed rollout/)).toBeTruthy()
    expect(screen.queryByText(/mentioned you/)).toBeNull()
  })

  it("fires onItemClick and shows the empty label", () => {
    const onItemClick = vi.fn()
    render(<ActivityPanel items={ITEMS} onItemClick={onItemClick} />)
    fireEvent.click(screen.getByRole("button", { name: /Maya/ }))
    expect(onItemClick).toHaveBeenCalledWith(expect.objectContaining({ id: "1" }))
    render(<ActivityPanel title="Empty feed" items={[]} />)
    expect(screen.getByText("No activity yet.")).toBeTruthy()
    expect(activityPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example readout follows the opened item", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Deploy bot/ }))
    expect(screen.getByText("LAST OPENED / 2")).toBeTruthy()
  })

  it("announces the filtered result count", () => {
    render(<ActivityPanel items={ITEMS} />)
    expect(screen.getByRole("status").textContent).toContain("Showing 3 of 3 events")
    fireEvent.click(screen.getByRole("button", { name: "Mentions" }))
    expect(screen.getByRole("status").textContent).toContain("Showing 1 of 3 events")
  })
})
