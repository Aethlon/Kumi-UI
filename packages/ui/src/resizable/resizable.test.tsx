import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Resizable } from "./resizable"
import Example from "./examples/resizable"

/* jsdom has no real media query list; this stub lets a test choose the
   viewport orientation and the reduced-motion preference. */
function mockMedia({ reduced = false, wide = false }: { reduced?: boolean; wide?: boolean } = {}) {
  const original = window.matchMedia
  window.matchMedia = ((query: string) => ({
    matches: query.includes("prefers-reduced-motion")
      ? reduced
      : query.includes("min-width")
        ? wide
        : false,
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
  vi.restoreAllMocks()
})

describe("Resizable", () => {
  it("renders both panes around a labelled separator", () => {
    render(
      <Resizable left={<p>Left content</p>} right={<p>Right content</p>} />,
    )
    expect(screen.getByText("Left content")).toBeTruthy()
    expect(screen.getByText("Right content")).toBeTruthy()
    const handle = screen.getByRole("separator", { name: "Resize panes" })
    expect(handle.getAttribute("aria-valuenow")).toBe("42")
    expect(handle.getAttribute("aria-valuemin")).toBe("20")
    expect(handle.getAttribute("aria-valuemax")).toBe("80")
  })

  it("moves the split with the arrow, Home and End keys", () => {
    const restore = mockMedia({ wide: true })
    try {
      render(<Resizable left={<p>Left</p>} right={<p>Right</p>} />)
      const handle = screen.getByRole("separator")
      handle.focus()
      fireEvent.keyDown(handle, { key: "ArrowRight" })
      expect(handle.getAttribute("aria-valuenow")).toBe("46")
      fireEvent.keyDown(handle, { key: "ArrowLeft", shiftKey: true })
      expect(handle.getAttribute("aria-valuenow")).toBe("36")
      fireEvent.keyDown(handle, { key: "End" })
      expect(handle.getAttribute("aria-valuenow")).toBe("80")
      fireEvent.keyDown(handle, { key: "Home" })
      expect(handle.getAttribute("aria-valuenow")).toBe("20")
    } finally {
      restore()
    }
  })

  it("tracks a pointer drag and flags the dragging state", () => {
    const restore = mockMedia({ wide: true })
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      width: 400,
      height: 200,
      top: 0,
      left: 0,
      right: 400,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    })
    try {
      const { container } = render(<Resizable left={<p>Left</p>} right={<p>Right</p>} />)
      const handle = screen.getByRole("separator")
      fireEvent.pointerDown(handle, { pointerId: 1, clientX: 40 })
      expect(container.querySelector('[data-slot="resizable"]')?.getAttribute("data-dragging")).toBe(
        "true",
      )
      fireEvent.pointerMove(handle, { pointerId: 1, clientX: 200 })
      expect(handle.getAttribute("aria-valuenow")).toBe("50")
      fireEvent.pointerUp(handle, { pointerId: 1 })
      expect(container.querySelector('[data-slot="resizable"]')?.getAttribute("data-dragging")).toBeNull()
    } finally {
      restore()
    }
  })

  it("collapses pane A on Enter and hides it from assistive tech", () => {
    const restore = mockMedia({ wide: true })
    try {
      const { container } = render(<Resizable left={<p>Left</p>} right={<p>Right</p>} />)
      const handle = screen.getByRole("separator")
      fireEvent.keyDown(handle, { key: "Enter" })
      expect(handle.getAttribute("aria-valuenow")).toBe("0")
      const pane = container.querySelector('[data-pane="a"] > div')
      expect(pane?.getAttribute("aria-hidden")).toBe("true")
      expect(pane?.hasAttribute("inert")).toBe(true)
      fireEvent.keyDown(handle, { key: "Enter" })
      expect(handle.getAttribute("aria-valuenow")).toBe("42")
    } finally {
      restore()
    }
  })

  it("living example autoplays, pauses on hover and hands over on interaction", () => {
    vi.useFakeTimers()
    const restore = mockMedia({ reduced: false })
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      const handle = screen.getByRole("separator")
      expect(root.getAttribute("data-autoplay")).toBe("playing")
      expect(handle.getAttribute("aria-valuenow")).toBe("42")

      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(handle.getAttribute("aria-valuenow")).toBe("58")

      fireEvent.pointerEnter(root)
      expect(root.getAttribute("data-autoplay")).toBe("paused")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(handle.getAttribute("aria-valuenow")).toBe("58")

      fireEvent.pointerLeave(root)
      fireEvent.pointerDown(root, { pointerId: 2 })
      expect(root.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(handle.getAttribute("aria-valuenow")).toBe("58")
    } finally {
      restore()
    }
  })

  it("living example stays static under reduced motion", () => {
    vi.useFakeTimers()
    const restore = mockMedia({ reduced: true })
    try {
      const { container } = render(<Example />)
      const root = container.firstElementChild as HTMLElement
      expect(root.getAttribute("data-autoplay")).toBe("reduced")
      act(() => {
        vi.advanceTimersByTime(5200)
      })
      expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe("42")
    } finally {
      restore()
    }
  })
})
