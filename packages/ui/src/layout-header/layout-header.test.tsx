import { act, fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LayoutHeader } from "./layout-header"
import { layoutHeaderVariants } from "./layout-header.variants"
import Example from "./examples/layout-header"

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

describe("LayoutHeader", () => {
  it("renders title, description, meta and actions in a header element", () => {
    const { container } = render(
      <LayoutHeader
        title="Workspace"
        description="Page banner"
        meta="#WS-01"
        actions={<button type="button">Settings</button>}
      >
        <span>leading note</span>
      </LayoutHeader>,
    )

    const root = container.querySelector('[data-slot="layout-header"]')
    expect(root?.tagName).toBe("HEADER")
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("Page banner")).toBeTruthy()
    expect(screen.getByText("#WS-01")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Settings" })).toBeTruthy()
    expect(screen.getByText("leading note")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-title"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-meta"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-actions"]')).toBeTruthy()
  })

  it("omits empty slots and marks sticky mode", () => {
    const { container } = render(<LayoutHeader sticky>plain banner</LayoutHeader>)
    const root = container.querySelector('[data-slot="layout-header"]')

    expect(screen.getByText("plain banner")).toBeTruthy()
    expect(container.querySelector('[data-slot="layout-header-title"]')).toBeNull()
    expect(container.querySelector('[data-slot="layout-header-actions"]')).toBeNull()
    expect(root?.getAttribute("data-sticky")).toBe("true")
    expect(root?.className).toContain("data-[sticky=true]:sticky")
  })

  it("exposes token-only variant maps", () => {
    expect(layoutHeaderVariants({})).toContain("border-border/35")
    expect(layoutHeaderVariants({ variant: "quiet" })).toContain("bg-transparent")
    expect(layoutHeaderVariants({ size: "lg" })).toContain("sm:py-5")
  })
})

describe("LayoutHeaderExample", () => {
  it("autoplays the meta chip and sticky state, then hands over", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      expect(container.querySelector('[data-autoplay="on"]')).toBeTruthy()
      expect(screen.getByText("#WS-01 | 08:42")).toBeTruthy()
      expect(screen.getByText("Meta visible | sticky off")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.queryByText("#WS-01 | 08:42")).toBeNull()
      expect(screen.getByText("Meta hidden | sticky off")).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByText("#WS-01 | 08:42")).toBeTruthy()
      expect(screen.getByText("Meta visible | sticky on")).toBeTruthy()
      expect(
        container.querySelector('[data-slot="layout-header"]')?.getAttribute("data-sticky"),
      ).toBe("true")

      fireEvent.pointerDown(container.querySelector("[data-autoplay]") as HTMLElement)
      expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
