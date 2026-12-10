import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EmptyOverlay } from "./empty-overlay"

afterEach(cleanup)

describe("EmptyOverlay", () => {
  it("renders title, description and the action", () => {
    render(
      <EmptyOverlay
        title="No runs yet"
        description="Start the first run to fill this lane."
        actionLabel="Create run"
      />
    )
    expect(screen.getByText("No runs yet")).toBeTruthy()
    expect(screen.getByText("Start the first run to fill this lane.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Create run" })).toBeTruthy()
  })

  it("runs the action when its button is clicked", () => {
    const onAction = vi.fn()
    render(
      <EmptyOverlay title="Nothing here" actionLabel="Create item" onAction={onAction} />
    )
    fireEvent.click(screen.getByRole("button", { name: "Create item" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("applies the quiet dashed panel variant", () => {
    const { container } = render(
      <EmptyOverlay variant="quiet" size="sm" title="Quiet empty" />
    )
    const panel = container.querySelector(
      '[data-slot="empty-overlay"] > div'
    )
    expect(panel?.className).toContain("border-dashed")
    expect(panel?.className).toContain("max-w-xs")
  })

  it("renders nothing when closed", () => {
    const { container } = render(<EmptyOverlay open={false} title="Hidden" />)
    expect(container.querySelector('[data-slot="empty-overlay"]')).toBeNull()
  })
})
