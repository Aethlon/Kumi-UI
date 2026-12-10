import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StickyBanner } from "./sticky-banner"
import Example from "./examples/sticky-banner"

describe("StickyBanner", () => {
  it("renders badge, title and body and stays pinned via sticky classes", () => {
    const { container } = render(
      <StickyBanner variant="brand" badgeLabel="LIVE" title="Run #2048 is streaming">
        Vector search is in progress.
      </StickyBanner>,
    )
    const root = container.querySelector('[data-slot="sticky-banner"]')
    expect(root?.getAttribute("data-variant")).toBe("brand")
    expect(root?.className).toContain("sticky")
    expect(root?.className).toContain("top-0")
    expect(screen.getByText("LIVE")).toBeTruthy()
    expect(screen.getByText("Vector search is in progress.")).toBeTruthy()
  })

  it("fires the built-in action and dismisses with callbacks", () => {
    const onAction = vi.fn()
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <StickyBanner
        title="Autopilot paused"
        actionLabel="Resume"
        onAction={onAction}
        onDismiss={onDismiss}
        onOpenChange={onOpenChange}
      >
        Budget guard tripped.
      </StickyBanner>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Resume" }))
    expect(onAction).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole("button", { name: "Dismiss sticky banner" }))
    expect(screen.queryByText("Budget guard tripped.")).toBeNull()
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("honours controlled open=false and icon=null", () => {
    const { container: hidden } = render(<StickyBanner open={false}>Never shown.</StickyBanner>)
    expect(hidden.querySelector('[data-slot="sticky-banner"]')).toBeNull()

    const { container } = render(
      <StickyBanner variant="error" icon={null}>
        No glyph here.
      </StickyBanner>,
    )
    expect(container.querySelector('[data-slot="sticky-banner-icon"]')).toBeNull()
  })

  it("dismisses and restores in the example scroll panel", () => {
    render(<Example />)
    expect(screen.getByText("Run #2048 is streaming")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss sticky banner" }))
    expect(screen.queryByText("Run #2048 is streaming")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Restore banner" }))
    expect(screen.getByText("Run #2048 is streaming")).toBeTruthy()
  })
})
