import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { useState } from "react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Portal } from "./portal"
import Example from "./examples/portal"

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
  cleanup()
  vi.useRealTimers()
  document.body.innerHTML = ""
})

describe("Portal", () => {
  it("renders children into document.body by default", () => {
    render(
      <div data-testid="origin">
        <Portal>
          <p>Portalled card</p>
        </Portal>
      </div>,
    )
    expect(screen.getByText("Portalled card")).toBeTruthy()
    expect(screen.getByTestId("origin").textContent).not.toContain("Portalled card")
    expect(document.body.textContent).toContain("Portalled card")
  })

  it("renders into an explicit container", () => {
    const host = document.createElement("section")
    host.id = "explicit-host"
    document.body.append(host)
    render(
      <Portal container={host}>
        <p>Inside explicit host</p>
      </Portal>,
    )
    expect(host.textContent).toContain("Inside explicit host")
  })

  it("resolves a target selector", () => {
    render(
      <>
        <div id="portal-target" />
        <Portal target="#portal-target">
          <span>Routed by selector</span>
        </Portal>
      </>,
    )
    expect(document.getElementById("portal-target")?.textContent).toContain("Routed by selector")
  })

  it("disabled renders children inline in place", () => {
    const { container } = render(
      <div>
        <Portal disabled>Inline content</Portal>
      </div>,
    )
    expect(container.textContent).toContain("Inline content")
    expect(container.querySelector('[data-slot="portal"]')).toBeTruthy()
  })

  it("interactive: toggle sets content and a button inside the portal works", () => {
    function Demo() {
      const [open, setOpen] = useState(false)
      const [count, setCount] = useState(0)
      return (
        <>
          <button type="button" onClick={() => setOpen((value) => !value)}>
            Toggle portal
          </button>
          {open ? (
            <Portal>
              <div>
                <span>Count {count}</span>
                <button type="button" onClick={() => setCount((value) => value + 1)}>
                  Increment in portal
                </button>
              </div>
            </Portal>
          ) : null}
        </>
      )
    }
    render(<Demo />)
    expect(screen.queryByText(/Count 0/)).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Toggle portal" }))
    expect(screen.getByText("Count 0")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Increment in portal" }))
    expect(screen.getByText("Count 1")).toBeTruthy()
  })

  it("living example autoplays the portal host, pauses on hover and hands over", () => {
    vi.useFakeTimers()
    const restore = mockReducedMotion(false)
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(root.getAttribute("data-host")).toBe("body")
      expect(document.querySelector('[data-slot="portal"]')?.getAttribute("data-target")).toBe(
        "body",
      )

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(root.getAttribute("data-host")).toBe("demo")
      expect(document.querySelector('[data-slot="portal"]')?.getAttribute("data-target")).toBe(
        "custom",
      )

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-host")).toBe("demo")

      fireEvent.pointerLeave(root)
      fireEvent.click(screen.getByRole("button", { name: "Move portal" }))
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      expect(root.getAttribute("data-host")).toBe("body")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(root.getAttribute("data-host")).toBe("body")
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
      expect(root.getAttribute("data-host")).toBe("body")
    } finally {
      restore()
    }
  })
})
