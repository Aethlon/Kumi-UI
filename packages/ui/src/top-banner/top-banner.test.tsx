import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { TopBanner } from "./top-banner"
import Example from "./examples/top-banner"

describe("TopBanner", () => {
  it("renders badge, title, body and the built-in action", () => {
    const onAction = vi.fn()
    const { container } = render(
      <TopBanner variant="brand" badgeLabel="NEW" title="Kumi 0.4 is live" actionLabel="View changelog" onAction={onAction}>
        Streaming answers ship today.
      </TopBanner>,
    )
    expect(container.querySelector('[data-slot="top-banner"]')?.getAttribute("data-variant")).toBe("brand")
    expect(container.querySelector('[data-slot="top-banner-icon"]')).toBeTruthy()
    expect(screen.getByText("NEW")).toBeTruthy()
    expect(screen.getByText("Kumi 0.4 is live")).toBeTruthy()
    expect(screen.getByText("Streaming answers ship today.")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "View changelog" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("dismisses itself, calls onDismiss and onOpenChange, and stays gone", () => {
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <TopBanner title="Heads up" onDismiss={onDismiss} onOpenChange={onOpenChange}>
        Maintenance tonight.
      </TopBanner>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss top banner" }))
    expect(screen.queryByText("Maintenance tonight.")).toBeNull()
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("honours controlled open=false and suppresses the glyph with icon=null", () => {
    const { container: hidden } = render(<TopBanner open={false}>Never shown.</TopBanner>)
    expect(hidden.querySelector('[data-slot="top-banner"]')).toBeNull()

    const { container } = render(
      <TopBanner variant="warning" icon={null}>
        No glyph here.
      </TopBanner>,
    )
    expect(container.querySelector('[data-slot="top-banner-icon"]')).toBeNull()
  })

  it("renders the action as a link when actionHref is set", () => {
    render(
      <TopBanner title="Release notes" actionLabel="Read more" actionHref="#changelog">
        What changed.
      </TopBanner>,
    )
    expect(screen.getByRole("link", { name: "Read more" }).getAttribute("href")).toBe("#changelog")
  })

  it("dismisses and restores in the example", () => {
    render(<Example />)
    expect(screen.getByText("Kumi 0.4 is live")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss top banner" }))
    expect(screen.queryByText("Streaming answers ship today.")).toBeNull()
    expect(screen.queryByText("Kumi 0.4 is live")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Restore banner" }))
    expect(screen.getByText("Kumi 0.4 is live")).toBeTruthy()
  })
})
