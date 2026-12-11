import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TapReveal } from "./tap-reveal"
import Example from "./examples/tap-reveal"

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

function root() {
  return document.querySelector('[data-slot="tap-reveal"]') as HTMLElement
}

function layer() {
  return document.querySelector('[data-slot="tap-reveal-layer"]') as HTMLElement
}

function renderSurface(extra: React.ComponentProps<typeof TapReveal> = {}) {
  return render(
    <TapReveal
      label="Redacted memo"
      reveal={<p>March 14, cleared by legal</p>}
      {...extra}
    >
      <p>The launch date is redacted</p>
    </TapReveal>,
  )
}

describe("TapReveal", () => {
  it("renders the base and reveal layers, hidden by default", () => {
    renderSurface()
    expect(screen.getByText("The launch date is redacted")).toBeTruthy()
    expect(screen.getByText("March 14, cleared by legal")).toBeTruthy()
    expect(root().getAttribute("data-revealed")).toBe("false")
    expect(root().getAttribute("role")).toBe("button")
    expect(root().getAttribute("tabindex")).toBe("0")
    expect(root().getAttribute("aria-label")).toBe("Redacted memo")
    expect(layer().className).toContain("pointer-events-none")
    expect(layer().className).toContain("absolute")
  })

  it("registers the radius property and reduced-motion transition in a scoped style tag", () => {
    const { container } = renderSurface()
    const css = container.querySelector("style")?.textContent ?? ""
    expect(css).toContain('@property --tr-r { syntax: "<length>"; inherits: false; initial-value: 0px; }')
    expect(css).toContain("mask-image: radial-gradient(circle var(--tr-r) at var(--tr-x) var(--tr-y)")
    expect(css).toContain("180ms var(--ease-smooth")
    expect(css).toContain("120ms var(--ease-exit")
    expect(css).toContain("@media (prefers-reduced-motion: reduce)")
    expect(css).toContain("transition: none")
  })

  it("reveals at the pointer on pointerdown and writes the CSS vars on the root", () => {
    const onRevealedChange = vi.fn()
    renderSurface({ onRevealedChange })
    fireEvent.pointerDown(root(), { clientX: 40, clientY: 24, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("true")
    expect(root().style.getPropertyValue("--tr-x")).toBe("40px")
    expect(root().style.getPropertyValue("--tr-y")).toBe("24px")
    expect(root().style.getPropertyValue("--tr-r")).toBe("88px")
    expect(onRevealedChange).toHaveBeenCalledWith(true)
  })

  it("follows the pointer 1:1 while held, then hides on pointerup in hold mode", () => {
    renderSurface()
    fireEvent.pointerDown(root(), { clientX: 40, clientY: 24, pointerId: 1 })
    fireEvent.pointerMove(root(), { clientX: 70, clientY: 30, pointerId: 1 })
    expect(root().style.getPropertyValue("--tr-x")).toBe("70px")
    expect(root().style.getPropertyValue("--tr-y")).toBe("30px")
    expect(root().getAttribute("data-revealed")).toBe("true")

    fireEvent.pointerUp(root(), { clientX: 70, clientY: 30, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("false")
    expect(root().style.getPropertyValue("--tr-r")).toBe("0px")
  })

  it("hides on pointerleave and pointercancel while holding", () => {
    renderSurface()
    fireEvent.pointerDown(root(), { clientX: 10, clientY: 10, pointerId: 1 })
    fireEvent.pointerLeave(root())
    expect(root().getAttribute("data-revealed")).toBe("false")

    fireEvent.pointerDown(root(), { clientX: 10, clientY: 10, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("true")
    fireEvent.pointerCancel(root(), { pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("false")
  })

  it("stays revealed after pointerup in toggle mode and toggles off on the next tap", () => {
    renderSurface({ mode: "toggle" })
    expect(root().getAttribute("aria-pressed")).toBe("false")
    fireEvent.pointerDown(root(), { clientX: 12, clientY: 8, pointerId: 1 })
    fireEvent.pointerUp(root(), { clientX: 12, clientY: 8, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("true")
    expect(root().getAttribute("aria-pressed")).toBe("true")

    fireEvent.pointerDown(root(), { clientX: 12, clientY: 8, pointerId: 1 })
    fireEvent.pointerUp(root(), { clientX: 12, clientY: 8, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("false")
    expect(root().getAttribute("aria-pressed")).toBe("false")
  })

  it("toggles with Enter and Space, starting at the centre", () => {
    renderSurface()
    fireEvent.keyDown(root(), { key: "Enter" })
    expect(root().getAttribute("data-revealed")).toBe("true")
    expect(root().style.getPropertyValue("--tr-x")).toBe("0px")
    fireEvent.keyDown(root(), { key: " " })
    expect(root().getAttribute("data-revealed")).toBe("false")
  })

  it("hides on Escape", () => {
    renderSurface({ mode: "toggle" })
    fireEvent.keyDown(root(), { key: "Enter" })
    expect(root().getAttribute("data-revealed")).toBe("true")
    fireEvent.keyDown(root(), { key: "Escape" })
    expect(root().getAttribute("data-revealed")).toBe("false")
  })

  it("moves the reveal centre 16px per arrow key, clamped at the edges", () => {
    renderSurface({ mode: "toggle" })
    fireEvent.keyDown(root(), { key: "Enter" })
    fireEvent.keyDown(root(), { key: "ArrowRight" })
    expect(root().style.getPropertyValue("--tr-x")).toBe("16px")
    fireEvent.keyDown(root(), { key: "ArrowDown" })
    expect(root().style.getPropertyValue("--tr-y")).toBe("16px")
    fireEvent.keyDown(root(), { key: "ArrowLeft" })
    expect(root().style.getPropertyValue("--tr-x")).toBe("0px")
    fireEvent.keyDown(root(), { key: "ArrowLeft" })
    expect(root().style.getPropertyValue("--tr-x")).toBe("0px")
    fireEvent.keyDown(root(), { key: "ArrowUp" })
    expect(root().style.getPropertyValue("--tr-y")).toBe("0px")
  })

  it("honors defaultRevealed and stays put when controlled", () => {
    const { unmount } = renderSurface({ defaultRevealed: true, radius: 64 })
    expect(root().getAttribute("data-revealed")).toBe("true")
    expect(root().style.getPropertyValue("--tr-r")).toBe("64px")
    unmount()

    const onRevealedChange = vi.fn()
    renderSurface({ revealed: false, onRevealedChange })
    fireEvent.keyDown(root(), { key: "Enter" })
    expect(onRevealedChange).toHaveBeenCalledWith(true)
    expect(root().getAttribute("data-revealed")).toBe("false")
  })

  it("applies size and variant classes with a 44px touch floor", () => {
    const { unmount } = renderSurface({ size: "sm" })
    expect(root().className).toContain("rounded-md")
    expect(root().className).toContain("min-h-11")
    expect(root().className).toContain("border-border/35")
    expect(root().className).toContain("bg-card")
    expect(root().className).toContain("overflow-hidden")
    unmount()

    renderSurface({ size: "lg", variant: "quiet" })
    expect(root().className).toContain("rounded-2xl")
    expect(root().className).toContain("bg-transparent")
  })

  it("is reduced-motion safe without timing assumptions", () => {
    const { container } = renderSurface()
    /* The scoped sheet is the whole motion contract: no transition exists
       under prefers-reduced-motion, so the reveal can never tween there. */
    expect(container.querySelector("style")?.textContent).toContain(
      "@media (prefers-reduced-motion: reduce)",
    )
    fireEvent.pointerDown(root(), { clientX: 5, clientY: 5, pointerId: 1 })
    expect(root().getAttribute("data-revealed")).toBe("true")
  })
})

describe("TapRevealExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(root().getAttribute("data-revealed")).toBe("false")
    expect(screen.getAllByText("March 14").length).toBeGreaterThan(0)
  })

  it("loops the lens across three positions, pauses on hover and hands over on interaction", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(root().getAttribute("data-revealed")).toBe("false")

      act(() => vi.advanceTimersByTime(867))
      expect(root().getAttribute("data-revealed")).toBe("true")
      expect(root().style.getPropertyValue("--tr-x")).toBe("24%")

      act(() => vi.advanceTimersByTime(867))
      expect(root().style.getPropertyValue("--tr-x")).toBe("52%")

      fireEvent.mouseEnter(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      act(() => vi.advanceTimersByTime(2600))
      expect(root().style.getPropertyValue("--tr-x")).toBe("52%")

      fireEvent.pointerDown(root(), { clientX: 10, clientY: 10, pointerId: 1 })
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(2600))
      expect(root().style.getPropertyValue("--tr-x")).toBe("10px")
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
