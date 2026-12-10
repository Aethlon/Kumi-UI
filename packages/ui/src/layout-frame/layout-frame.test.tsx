import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LayoutFrame } from "./layout-frame"
import { layoutFrameVariants } from "./layout-frame.variants"
import Example from "./examples/layout-frame"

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

describe("LayoutFrame", () => {
  it("renders landmark slot children in the layout-frame slot", () => {
    const { container } = render(
      <LayoutFrame>
        <header>page banner</header>
        <main>page main</main>
        <footer>page foot</footer>
      </LayoutFrame>,
    )

    const root = container.querySelector('[data-slot="layout-frame"]')
    expect(screen.getByText("page banner")).toBeTruthy()
    expect(screen.getByText("page main")).toBeTruthy()
    expect(screen.getByText("page foot")).toBeTruthy()
    expect(root?.className).toContain("flex-col")
    expect(root?.getAttribute("data-fill")).toBeNull()
  })

  it("marks fillHeight with data-fill and the fill utilities", () => {
    const { container } = render(<LayoutFrame fillHeight>filled shell</LayoutFrame>)
    const root = container.querySelector('[data-slot="layout-frame"]')

    expect(root?.getAttribute("data-fill")).toBe("true")
    expect(root?.className).toContain("min-h-full")
  })

  it("exposes a token-only variant map", () => {
    expect(layoutFrameVariants({})).toContain("bg-background")
    expect(layoutFrameVariants({ variant: "muted" })).toContain("bg-muted/30")
    expect(layoutFrameVariants({ variant: "quiet" })).toContain("bg-transparent")
  })
})

describe("LayoutFrameExample", () => {
  it("composes a mini page and animates its footer reveal", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector('[data-autoplay="on"]')).toBeTruthy()
      expect(container.querySelector('[data-slot="layout-header"]')).toBeTruthy()
      expect(container.querySelector('[data-slot="layout-body"]')).toBeTruthy()

      const reveal = () =>
        container.querySelector('[data-slot="layout-frame-footer-reveal"]')
      expect(reveal()?.getAttribute("data-open")).toBe("true")
      expect(screen.getByText("Page footer strip")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(reveal()?.getAttribute("data-open")).toBe("false")
      expect(reveal()?.getAttribute("aria-hidden")).toBe("true")

      fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
      expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()

      act(() => vi.advanceTimersByTime(5200))
      expect(reveal()?.getAttribute("data-open")).toBe("false")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
