import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TopBanner } from "./top-banner"
import Example from "./examples/top-banner"

/** Override the suite's reduced-motion stub for the exit-animation path. */
function stubReducedMotion(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query.includes("prefers-reduced-motion") ? matches : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => false),
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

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

  it("marks itself open and dismisses without leaving a live region behind", () => {
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    const { container } = render(
      <TopBanner title="Heads up" onDismiss={onDismiss} onOpenChange={onOpenChange}>
        Maintenance tonight.
      </TopBanner>,
    )
    const root = container.querySelector('[data-slot="top-banner"]')
    expect(root?.hasAttribute("data-open")).toBe(true)

    fireEvent.click(screen.getByRole("button", { name: "Dismiss top banner" }))
    expect(screen.queryByText("Maintenance tonight.")).toBeNull()
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it("keeps the banner mounted through its exit tween, then unmounts", () => {
    stubReducedMotion(false)
    vi.useFakeTimers()
    const { container } = render(<TopBanner title="Animated">Exit tween.</TopBanner>)

    fireEvent.click(screen.getByRole("button", { name: "Dismiss top banner" }))
    const root = container.querySelector('[data-slot="top-banner"]')
    expect(screen.getByText("Exit tween.")).toBeTruthy()
    expect(root?.hasAttribute("data-closed")).toBe(true)

    act(() => {
      vi.advanceTimersByTime(400)
    })
    expect(screen.queryByText("Exit tween.")).toBeNull()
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

  it("grows its dismiss and action targets to 44px", () => {
    render(<TopBanner title="Touch" actionLabel="Open" />)
    expect(screen.getByRole("button", { name: "Dismiss top banner" }).className).toContain("size-11")
    expect(screen.getByRole("button", { name: "Open" }).className).toContain("min-h-11")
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
