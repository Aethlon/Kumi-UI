import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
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
    expect(screen.getByRole("heading", { name: "No runs yet" })).toBeTruthy()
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

  it("runs the exit tween before unmounting", async () => {
    const { container, rerender } = render(<EmptyOverlay title="No runs yet" />)
    rerender(<EmptyOverlay title="No runs yet" open={false} />)

    const exiting = container.querySelector('[data-slot="empty-overlay"]')
    expect(exiting?.getAttribute("data-state")).toBe("closed")
    expect(exiting?.className).toContain("data-[state=closed]:s02-overlay-out")

    await waitFor(() => {
      expect(container.querySelector('[data-slot="empty-overlay"]')).toBeNull()
    })
  })

  it("uses eased s02 motion that collapses under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<EmptyOverlay title="No runs yet" />)
    const root = container.querySelector('[data-slot="empty-overlay"]')
    const panel = container.querySelector('[data-slot="empty-overlay"] > div')

    expect(root?.className).toContain("data-[state=open]:s02-overlay-in")
    expect(panel?.className).toContain("s02-dialog-in")
    expect(root?.className).not.toContain("animate-bounce")
  })
})
