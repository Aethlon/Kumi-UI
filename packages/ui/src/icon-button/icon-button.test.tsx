import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { IconButton } from "./icon-button"
import Example from "./examples/icon-button"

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

describe("IconButton", () => {
  it("renders a labelled icon button with a pressed state", () => {
    const { container } = render(
      <IconButton label="Copy run link" pressed icon={<span aria-hidden>icon</span>} />,
    )
    const button = screen.getByRole("button", { name: "Copy run link" })
    expect(button.getAttribute("aria-pressed")).toBe("true")
    expect(button.getAttribute("type")).toBe("button")
    expect(container.querySelector('[data-slot="icon-button"]')).toBe(button)
  })

  it("keeps a 44px touch target and forwards className", () => {
    render(<IconButton label="Settings" icon={<span aria-hidden>icon</span>} className="ring-1" />)
    const button = screen.getByRole("button", { name: "Settings" })
    expect(button.className).toContain("max-sm:size-11")
    expect(button.className).toContain("ring-1")
  })

  it("respects an explicit type", () => {
    render(<IconButton label="Submit" type="submit" icon={<span aria-hidden>icon</span>} />)
    expect(screen.getByRole("button", { name: "Submit" }).getAttribute("type")).toBe("submit")
  })
})

describe("IconButtonExample", () => {
  it("stays static under prefers-reduced-motion", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Watch run" })).toBeTruthy()
  })

  it("autoplays the watched state and hands over on press", () => {
    const restore = allowMotion()
    vi.useFakeTimers()
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as HTMLElement
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      expect(screen.getByRole("button", { name: "Watch run" })).toBeTruthy()

      act(() => vi.advanceTimersByTime(2600))
      expect(screen.getByRole("button", { name: "Stop watching run" })).toBeTruthy()

      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => vi.advanceTimersByTime(5200))
      expect(screen.getByRole("button", { name: "Stop watching run" })).toBeTruthy()
    } finally {
      vi.useRealTimers()
      restore()
    }
  })
})
