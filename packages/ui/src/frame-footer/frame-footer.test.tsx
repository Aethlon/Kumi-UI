import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FrameFooter } from "./frame-footer"
import { frameFooterVariants } from "./frame-footer.variants"
import Example from "./examples/frame-footer"

/* jsdom's setup reports prefers-reduced-motion as matching; opt this file into
   "motion allowed" only for the autoplay assertion, then restore. */
function allowMotion() {
  const original = window.matchMedia
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  })
  return () =>
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      writable: true,
      value: original,
    })
}

afterEach(() => {
  vi.useRealTimers()
})

describe("FrameFooter", () => {
  it("renders content, meta and actions in a footer element", () => {
    const { container } = render(
      <FrameFooter meta="3 runs · saved" actions={<button type="button">Open</button>}>
        <span>Summary line</span>
      </FrameFooter>,
    )

    const root = container.querySelector('[data-slot="frame-footer"]')
    expect(root?.tagName).toBe("FOOTER")
    expect(root?.getAttribute("data-size")).toBe("default")
    expect(screen.getByText("Summary line")).toBeTruthy()
    expect(screen.getByText("3 runs · saved")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Open" })).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-actions"]')).toBeTruthy()
  })

  it("omits meta and actions slots when empty", () => {
    const { container } = render(<FrameFooter>plain strip</FrameFooter>)

    expect(screen.getByText("plain strip")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer-meta"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer-actions"]')).toBeNull()
  })

  it("re-mounts the meta cell so a changed count can tween in", () => {
    const { container, rerender } = render(<FrameFooter meta="2 items" />)
    const first = container.querySelector('[data-slot="frame-footer-meta"]')
    expect(first?.className).toContain("motion-safe:[animation:s02-item-in_200ms")
    rerender(<FrameFooter meta="3 items" />)
    const second = container.querySelector('[data-slot="frame-footer-meta"]')
    expect(second).not.toBe(first)
    expect(second?.textContent).toBe("3 items")
  })

  it("exposes token-only variant maps", () => {
    expect(frameFooterVariants({})).toContain("border-border/35")
    expect(frameFooterVariants({ variant: "quiet" })).toContain("border-t-0")
    expect(frameFooterVariants({ size: "lg" })).toContain("sm:px-5")
  })
})

describe("FrameFooterExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("2 items · saved")).toBeTruthy()
  })

  it("autoplays the saved count and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByText("3 items · saved")).toBeTruthy()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      fireEvent.click(screen.getByRole("button", { name: "Add item" }))
      expect(screen.getByText("4 items · saved")).toBeTruthy()

      act(() => vi.advanceTimersByTime(5200))
      expect(screen.getByText("4 items · saved")).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
