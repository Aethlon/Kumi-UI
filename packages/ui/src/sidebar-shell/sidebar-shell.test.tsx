import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SidebarShell } from "./sidebar-shell"
import Example from "./examples/sidebar-shell"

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

describe("SidebarShell", () => {
  it("renders its canonical example with sections and badges", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="sidebar-shell"]')).toBeTruthy()
    const rail = container.querySelector('[data-slot="sidebar-shell-rail"]')
    expect(rail?.tagName).toBe("ASIDE")
    expect(rail?.getAttribute("data-rail-variant")).toBe("inset")
    expect(screen.getByText("Workspace")).toBeTruthy()
    expect(screen.getByText("12")).toBeTruthy()
    expect(screen.getByText("Overview panel")).toBeTruthy()
  })

  it("switches the active item and main panel", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Queue/ }))
    expect(screen.getByRole("button", { name: /Queue/ }).getAttribute("aria-current")).toBe(
      "page",
    )
    expect(screen.getByText("Queue panel")).toBeTruthy()
  })

  it("collapses to an icon rail, hiding labels from assistive tech", () => {
    const { container } = render(<Example />)
    const toggle = screen.getByRole("button", { name: "Toggle sidebar rail" })
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(toggle)
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(
      container.querySelector('[data-slot="sidebar-shell"]')?.getAttribute("data-collapsed"),
    ).toBe("true")
    const settings = screen.getByRole("button", { name: "Settings" })
    expect(
      settings.querySelector('[data-slot="sidebar-shell-item-label"]')?.getAttribute("aria-hidden"),
    ).toBe("true")
    expect(screen.getByText("Account").getAttribute("aria-hidden")).toBe("true")
  })

  it("marks the controlled active item", () => {
    render(
      <SidebarShell
        sections={[{ id: "s", items: [{ id: "a", label: "Alpha" }] }]}
        activeId="a"
      >
        Body
      </SidebarShell>,
    )
    expect(screen.getByRole("button", { name: /Alpha/ }).getAttribute("aria-current")).toBe(
      "page",
    )
  })

  it("living example autoplays the active item, pauses on hover and hands over", () => {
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
      fireEvent.click(screen.getByRole("button", { name: /Alerts/ }))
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
