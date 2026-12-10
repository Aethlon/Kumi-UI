import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CoachMark } from "./coach-mark"

afterEach(cleanup)

describe("CoachMark", () => {
  it("renders title, description and index chip", () => {
    render(
      <CoachMark
        index="01"
        title="This lane streams live"
        description="Telemetry lands here as runs start."
      />
    )
    expect(screen.getByText("01")).toBeTruthy()
    expect(screen.getByText("This lane streams live")).toBeTruthy()
    expect(screen.getByText("Telemetry lands here as runs start.")).toBeTruthy()
  })

  it("applies the brand edge variant and exposes its slot", () => {
    const { container } = render(
      <CoachMark variant="brand" title="Branded" description="Brand edge card." />
    )
    const slot = container.querySelector('[data-slot="coach-mark"]')
    expect(slot?.className).toContain("border-brand/45")
  })

  it("runs the primary action without dismissing", () => {
    const onAction = vi.fn()
    const onDismiss = vi.fn()
    render(
      <CoachMark
        title="Actionable"
        description="Try the action."
        actionLabel="Show me"
        onAction={onAction}
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Show me" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onDismiss).not.toHaveBeenCalled()
    expect(screen.getByText("Try the action.")).toBeTruthy()
  })

  it("dismisses via the X button and the footer dismiss label", () => {
    const onDismiss = vi.fn()
    const { rerender } = render(
      <CoachMark
        title="Dismissible"
        description="Close me."
        dismissLabel="Later"
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Close me.")).toBeNull()

    rerender(
      <CoachMark
        open
        title="Controlled"
        description="Controlled copy."
        dismissLabel="Later"
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Later" }))
    expect(onDismiss).toHaveBeenCalledTimes(2)
    // Controlled: visibility stays with the caller.
    expect(screen.getByText("Controlled copy.")).toBeTruthy()
  })
})
