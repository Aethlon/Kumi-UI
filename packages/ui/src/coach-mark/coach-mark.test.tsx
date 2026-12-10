import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CoachMark } from "./coach-mark"

afterEach(cleanup)

const card = () => document.querySelector('[data-slot="coach-mark"]')

describe("CoachMark", () => {
  it("renders title, description and index chip in an anchored popover", () => {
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
    expect(card()).toBeTruthy()
    expect(card()?.className).toContain("motion-reduce:animate-none")
  })

  it("applies the brand edge variant", () => {
    render(<CoachMark variant="brand" title="Branded" description="Brand edge card." />)
    expect(card()?.className).toContain("border-brand/45")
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

  it("closes on Escape and outside press", () => {
    const onDismiss = vi.fn()
    const { rerender } = render(
      <CoachMark title="Escapable" description="Escape me." onDismiss={onDismiss} />
    )
    fireEvent.keyDown(document, { key: "Escape" })
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Escape me.")).toBeNull()

    rerender(<CoachMark key="second" title="Outside" description="Press outside." onDismiss={onDismiss} />)
    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    expect(onDismiss).toHaveBeenCalledTimes(2)
    expect(screen.queryByText("Press outside.")).toBeNull()
  })

  it("honours controlled open=false", () => {
    render(<CoachMark open={false} title="Hidden" />)
    expect(card()).toBeNull()
  })

  it("caps its width on a 390px viewport", () => {
    render(<CoachMark title="Narrow" />)
    expect(card()?.className).toContain("max-w-[calc(100vw-1.5rem)]")
  })
})
