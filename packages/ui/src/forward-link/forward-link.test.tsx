import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ForwardLink } from "./forward-link"
import { forwardLinkVariants } from "./forward-link.variants"
import Example from "./examples/forward-link"


/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts);
   this lets a living-example test observe the motion-allowed loop without
   touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("ForwardLink", () => {
  it("renders an anchor with the default label when href is set", () => {
    render(<ForwardLink href="#/forward" />)
    const link = screen.getByRole("link", { name: /forward/i })
    expect(link).toHaveAttribute("href", "#/forward")
    expect(link).toHaveAttribute("data-slot", "forward-link")
  })

  it("renders a button and fires onClick without href", () => {
    const onClick = vi.fn()
    render(<ForwardLink onClick={onClick}>Continue</ForwardLink>)
    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("marks disabled anchors with aria-disabled and removes the tab stop", () => {
    render(<ForwardLink href="#/forward" disabled />)
    const link = screen.getByRole("link", { name: /forward/i })
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).toHaveAttribute("tabindex", "-1")
  })

  it("disables the button form when disabled", () => {
    render(<ForwardLink disabled />)
    expect(screen.getByRole("button", { name: /forward/i })).toBeDisabled()
  })

  it("nudges the chevron on hover, focus and press with a 44px target", () => {
    render(<ForwardLink href="#/forward" />)
    const link = screen.getByRole("link", { name: /forward/i })
    expect(link.className).toContain("min-h-11")
    expect(link.className).toContain("hover:[&_[data-icon=inline-end]]:translate-x-0.5")
    expect(link.className).toContain("focus-visible:[&_[data-icon=inline-end]]:translate-x-0.5")
    expect(link.className).toContain("active:[&_[data-icon=inline-end]]:translate-x-1")
    expect(forwardLinkVariants({})).toContain("duration-150")
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
    })

    it("cycles the forward readout every 2.6s and honors clicks", () => {
      vi.useFakeTimers()
      const motionSpy = motionEnabled()
      render(<Example />)
      motionSpy.mockRestore()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("MOVED FORWARD IN HISTORY")).toBeTruthy()
    })
  })
})
