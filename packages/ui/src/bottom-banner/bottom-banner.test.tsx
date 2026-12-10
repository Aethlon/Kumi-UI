import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BottomBanner } from "./bottom-banner"
import Example from "./examples/bottom-banner"

describe("BottomBanner", () => {
  it("renders badge, title, body and fires the built-in action", () => {
    const onAction = vi.fn()
    const { container } = render(
      <BottomBanner variant="success" badgeLabel="SAVED" title="All changes saved" actionLabel="Share link" onAction={onAction}>
        Draft v9 was published.
      </BottomBanner>,
    )
    expect(container.querySelector('[data-slot="bottom-banner"]')?.getAttribute("data-variant")).toBe("success")
    expect(screen.getByText("SAVED")).toBeTruthy()
    expect(screen.getByText("All changes saved")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Share link" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("dismisses itself and calls onDismiss / onOpenChange", () => {
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <BottomBanner title="Preview" onDismiss={onDismiss} onOpenChange={onOpenChange}>
        Changes don't save yet.
      </BottomBanner>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss bottom banner" }))
    expect(screen.queryByText("Changes don't save yet.")).toBeNull()
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("pins to the viewport bottom when fixed, and honours open=false", () => {
    const { container } = render(
      <BottomBanner fixed title="Pinned">
        Stuck to the bottom edge.
      </BottomBanner>,
    )
    const root = container.querySelector('[data-slot="bottom-banner"]')
    expect(root?.getAttribute("data-fixed")).toBe("true")
    expect(root?.className).toContain("fixed")

    const { container: hidden } = render(<BottomBanner open={false}>Never shown.</BottomBanner>)
    expect(hidden.querySelector('[data-slot="bottom-banner"]')).toBeNull()
  })

  it("dismisses and restores in the example", () => {
    render(<Example />)
    expect(screen.getByText("Try lattice telemetry")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss bottom banner" }))
    expect(screen.queryByText("Try lattice telemetry")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Restore banner" }))
    expect(screen.getByText("Try lattice telemetry")).toBeTruthy()
  })
})
