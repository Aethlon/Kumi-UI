import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SidebarLayout } from "./sidebar-layout"
import Example from "./examples/sidebar-layout"

/* jsdom has no real media query list; this stub lets a test choose whether the
   user prefers reduced motion while autoplay is exercised. */
function mockReducedMotion(reduced: boolean) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
  return () => {
    window.matchMedia = original
  }
}

afterEach(() => {
  vi.useRealTimers()
})

describe("SidebarLayout", () => {
  it("renders the example shell with a labelled complementary rail", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sidebar-layout"]')).toBeTruthy()
    const rail = container.querySelector('[data-slot="sidebar-layout-sidebar"]')
    expect(rail?.tagName).toBe("ASIDE")
    expect(rail?.getAttribute("aria-label")).toBe("Workspace navigation")
    expect(screen.getByRole("button", { name: "Overview" }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByText("Overview panel")).toBeTruthy()
  })

  it("switches the active section from the rail", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Queue" }))
    expect(screen.getByRole("button", { name: "Queue" }).getAttribute("aria-current")).toBe("page")
    expect(screen.getByText("Queue panel")).toBeTruthy()
  })

  it("collapses the rail content from the toggle", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    const rail = container.querySelector('[data-slot="sidebar-layout-sidebar"]')
    expect(rail?.getAttribute("data-collapsed")).toBe("true")
    const content = container.querySelector('[data-slot="sidebar-layout-content"]')
    expect(content?.getAttribute("data-state")).toBe("closed")
    expect(content?.getAttribute("aria-hidden")).toBe("true")
    expect(content?.hasAttribute("inert")).toBe(true)
    expect(screen.queryByRole("button", { name: "Overview" })).toBeNull()
  })

  it("renders the rail at the end when position is end", () => {
    const { container } = render(
      <SidebarLayout position="end" sidebar={<span>Rail end</span>}>
        Main
      </SidebarLayout>,
    )
    const shell = container.querySelector('[data-slot="sidebar-layout"]')
    expect(shell?.getAttribute("data-position")).toBe("end")
    expect(screen.getByText("Rail end")).toBeTruthy()
    expect(screen.getByText("Main")).toBeTruthy()
  })

  it("living example autoplays the active section, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(screen.getByText("Overview panel")).toBeTruthy()

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("Queue panel")).toBeTruthy()

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Queue panel")).toBeTruthy()

      fireEvent.pointerLeave(root)
      fireEvent.click(screen.getByRole("button", { name: "Alerts" }))
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Alerts panel")).toBeTruthy()
    } finally {
      restore()
    }
  })

  it("living example stays static under reduced motion", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(true)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByText("Overview panel")).toBeTruthy()
    } finally {
      restore()
    }
  })
})
