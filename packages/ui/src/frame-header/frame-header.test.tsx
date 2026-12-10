import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FrameHeader } from "./frame-header"
import { frameHeaderVariants } from "./frame-header.variants"
import Example from "./examples/frame-header"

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

describe("FrameHeader", () => {
  it("renders title, description, meta and actions in a header element", () => {
    const { container } = render(
      <FrameHeader
        title="Run · nightly-eval"
        description="Instrument strip"
        meta="#A013F"
        actions={<button type="button">Refresh</button>}
      >
        <span>leading note</span>
      </FrameHeader>,
    )

    const root = container.querySelector('[data-slot="frame-header"]')
    expect(root?.tagName).toBe("HEADER")
    expect(root?.getAttribute("data-size")).toBe("default")
    expect(screen.getByText("Run · nightly-eval")).toBeTruthy()
    expect(screen.getByText("Instrument strip")).toBeTruthy()
    expect(screen.getByText("#A013F")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Refresh" })).toBeTruthy()
    expect(screen.getByText("leading note")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-actions"]')).toBeTruthy()
  })

  it("omits empty slots when no title or actions are given", () => {
    const { container } = render(<FrameHeader>plain strip</FrameHeader>)

    expect(screen.getByText("plain strip")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header-title"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-header-meta"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-header-actions"]')).toBeNull()
  })

  it("re-mounts the meta cell so a changed value can tween in", () => {
    const { container, rerender } = render(<FrameHeader meta="08:42" />)
    const first = container.querySelector('[data-slot="frame-header-meta"]')
    expect(first?.className).toContain("motion-safe:[animation:s02-item-in_200ms")
    rerender(<FrameHeader meta="08:43" />)
    const second = container.querySelector('[data-slot="frame-header-meta"]')
    expect(second).not.toBe(first)
    expect(second?.textContent).toBe("08:43")
  })

  it("exposes token-only variant maps", () => {
    expect(frameHeaderVariants({})).toContain("border-border/35")
    expect(frameHeaderVariants({ variant: "quiet" })).toContain("border-b-0")
    expect(frameHeaderVariants({ size: "sm" })).toContain("px-3")
  })
})

describe("FrameHeaderExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("Meta #A013F · 08:42")).toBeTruthy()
  })

  it("autoplays the meta and hands over when refreshed", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByText("Meta #A013F · 08:43")).toBeTruthy()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      fireEvent.click(screen.getByRole("button", { name: "Refresh header meta" }))
      expect(screen.getByText("Meta #A013F · 08:44")).toBeTruthy()

      act(() => vi.advanceTimersByTime(5200))
      expect(screen.getByText("Meta #A013F · 08:44")).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
