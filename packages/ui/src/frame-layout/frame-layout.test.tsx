import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FrameLayout } from "./frame-layout"
import { frameLayoutVariants } from "./frame-layout.variants"
import Example from "./examples/frame-layout"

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

describe("FrameLayout", () => {
  it("renders a section with header strip, body slot and footer strip", () => {
    const { container } = render(
      <FrameLayout
        title="Observatory"
        meta="#OBS-01"
        footer={<span>frame foot</span>}
        footerMeta="synced"
        actions={<button type="button">Refresh</button>}
      >
        <p>frame body copy</p>
      </FrameLayout>,
    )

    const root = container.querySelector('[data-slot="frame-layout"]')
    expect(root?.tagName).toBe("SECTION")
    expect(root?.getAttribute("data-variant")).toBe("default")
    expect(screen.getByText("Observatory")).toBeTruthy()
    expect(screen.getByText("#OBS-01")).toBeTruthy()
    expect(screen.getByText("frame body copy")).toBeTruthy()
    expect(screen.getByText("frame foot")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-layout-body"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeTruthy()
  })

  it("omits strips when no header or footer props are given", () => {
    const { container } = render(<FrameLayout>bare frame</FrameLayout>)

    expect(screen.getByText("bare frame")).toBeTruthy()
    expect(container.querySelector('[data-slot="frame-header"]')).toBeNull()
    expect(container.querySelector('[data-slot="frame-footer"]')).toBeNull()
  })

  it("collapses the footer strip with a reversible inline reveal", () => {
    const { container, rerender } = render(
      <FrameLayout footer={<span>frame foot</span>} footerMeta="synced">
        body
      </FrameLayout>,
    )
    const reveal = () => container.querySelector('[data-slot="frame-layout-footer-reveal"]')
    expect(reveal()?.getAttribute("data-state")).toBe("open")
    expect(reveal()?.className).toContain("grid-rows-[1fr]")

    rerender(<FrameLayout>body</FrameLayout>)
    expect(reveal()?.getAttribute("data-state")).toBe("closed")
    expect(reveal()?.className).toContain("grid-rows-[0fr]")
    expect(reveal()?.hasAttribute("inert")).toBe(true)
    // Exit keeps its content mounted inside the collapsing row.
    expect(screen.getByText("frame foot")).toBeTruthy()

    rerender(
      <FrameLayout footer={<span>frame foot</span>} footerMeta="synced">
        body
      </FrameLayout>,
    )
    expect(reveal()?.getAttribute("data-state")).toBe("open")
  })

  it("exposes token-only variant maps", () => {
    expect(frameLayoutVariants({})).toContain("rounded-2xl")
    expect(frameLayoutVariants({})).toContain("border-border/35")
    expect(frameLayoutVariants({ variant: "quiet" })).toContain("border-border/25")
  })
})

describe("FrameLayoutExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(
      container.querySelector('[data-slot="frame-layout-footer-reveal"]')?.getAttribute("data-state"),
    ).toBe("open")
  })

  it("autoplays variant and footer presence, then hands over", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const layout = () => container.querySelector('[data-slot="frame-layout"]')
      const footerReveal = () =>
        container.querySelector('[data-slot="frame-layout-footer-reveal"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")

      act(() => vi.advanceTimersByTime(2600))
      expect(layout()?.getAttribute("data-variant")).toBe("quiet")
      expect(footerReveal()?.getAttribute("data-state")).toBe("closed")

      act(() => vi.advanceTimersByTime(2600))
      expect(layout()?.getAttribute("data-variant")).toBe("muted")
      expect(footerReveal()?.getAttribute("data-state")).toBe("open")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(layout()?.getAttribute("data-variant")).toBe("muted")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
