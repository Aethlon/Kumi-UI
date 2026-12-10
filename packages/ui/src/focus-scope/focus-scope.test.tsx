import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FocusScope } from "./focus-scope"
import { focusScopeVariants } from "./focus-scope.variants"
import Example from "./examples/focus-scope"

afterEach(cleanup)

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

function ui(enabled: boolean, onEscape?: () => void) {
  return (
    <>
      <button type="button">Outside</button>
      <FocusScope enabled={enabled} onEscape={onEscape}>
        <button type="button">First</button>
        <button type="button">Middle</button>
        <button type="button">Last</button>
      </FocusScope>
    </>
  )
}

describe("FocusScope", () => {
  it("auto-focuses the first focusable item when enabled", () => {
    render(ui(true))
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
  })

  it("traps Tab: wraps from last back to first", () => {
    render(ui(true))
    const last = screen.getByRole("button", { name: "Last" })
    last.focus()
    fireEvent.keyDown(last, { key: "Tab" })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
  })

  it("traps Shift+Tab: wraps from first back to last", () => {
    render(ui(true))
    const first = screen.getByRole("button", { name: "First" })
    first.focus()
    fireEvent.keyDown(first, { key: "Tab", shiftKey: true })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Last" }))
  })

  it("does not wrap when loop is false", () => {
    render(
      <FocusScope loop={false}>
        <button type="button">Only first</button>
        <button type="button">Only last</button>
      </FocusScope>,
    )
    const last = screen.getByRole("button", { name: "Only last" })
    last.focus()
    fireEvent.keyDown(last, { key: "Tab" })
    expect(document.activeElement).toBe(last)
  })

  it("calls onEscape when Escape is pressed inside", () => {
    const onEscape = vi.fn()
    render(ui(true, onEscape))
    fireEvent.keyDown(screen.getByRole("button", { name: "First" }), { key: "Escape" })
    expect(onEscape).toHaveBeenCalledTimes(1)
  })

  it("restores focus to the previously focused element on disable", () => {
    const { rerender } = render(ui(false))
    const outside = screen.getByRole("button", { name: "Outside" })
    outside.focus()
    rerender(ui(true))
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
    rerender(ui(false))
    expect(document.activeElement).toBe(outside)
  })

  it("contained variant draws a token border box that settles when the trap engages", () => {
    expect(focusScopeVariants({ variant: "contained" })).toContain("border-border/35")
    expect(focusScopeVariants({ variant: "contained" })).toContain("bg-card")
    expect(focusScopeVariants({ variant: "contained" })).toContain(
      "data-[enabled=true]:ring-ring/30",
    )
    expect(focusScopeVariants({})).toContain("focus-visible:ring-ring/50")
  })

  it("exposes the enabled state on the scope element", () => {
    const { container, rerender } = render(<FocusScope enabled={false}>inside</FocusScope>)
    const root = container.querySelector('[data-slot="focus-scope"]')
    expect(root?.getAttribute("data-enabled")).toBe("false")
    rerender(<FocusScope enabled>inside</FocusScope>)
    expect(root?.getAttribute("data-enabled")).toBe("true")
  })
})

describe("FocusScopeExample", () => {
  it("stays static under prefers-reduced-motion with the trap engaged", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(container.querySelector('[data-slot="focus-scope"]')?.getAttribute("data-enabled")).toBe(
      "true",
    )
  })

  it("autoplays the trap state and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      const scope = () => container.querySelector('[data-slot="focus-scope"]')
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(scope()?.getAttribute("data-enabled")).toBe("true")

      act(() => vi.advanceTimersByTime(2600))
      expect(scope()?.getAttribute("data-enabled")).toBe("false")

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(scope()?.getAttribute("data-enabled")).toBe("false")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
